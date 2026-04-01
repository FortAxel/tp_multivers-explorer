import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { fetchCharacterById } from "../services/api";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

import "./CharacterDetail.css";

const schema = z.object({
    name: z.string().min(3, "Minimum 3 caractères"),
    email: z.string().email("Email invalide"),
    rating: z.coerce.number().min(1).max(5),
    comment: z.string().max(200).optional(),
});

type FormType = z.infer<typeof schema>;

const initialValues: FormType = {
    name: "",
    email: "",
    rating: 1,
    comment: "",
};

export default function CharacterDetail() {
    const { id } = useParams();

    const [character, setCharacter] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const dialogRef = useRef<HTMLDialogElement>(null);
    const [submittedData, setSubmittedData] = useState<FormType | null>(null);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        setError(null);

        fetchCharacterById(id)
            .then(setCharacter)
            .catch(() => setError("Erreur chargement personnage"))
            .finally(() => setLoading(false));
    }, [id]);

    const onSubmit = async (values: FormType, { resetForm }: any) => {
        setSubmittedData(values);
        dialogRef.current?.showModal();
        resetForm();
    };

    return (
        <div className="container">
            {loading && <p>Chargement...</p>}
            {error && <p>{error}</p>}

            {character && (
                <>
                    <h1>{character.name}</h1>
                    <img src={character.image} width={200} />
                    <p>Status: {character.status}</p>
                    <p>Species: {character.species}</p>
                    <p>Origin: {character.origin?.name}</p>

                    <h2>Laisser une note</h2>

                    <Formik<FormType>
                        initialValues={initialValues}
                        validationSchema={toFormikValidationSchema(schema)}
                        onSubmit={onSubmit}
                    >
                        {({ isSubmitting, isValid }) => (
                            <Form>
                                <div>
                                    <Field name="name" type="text" placeholder="Nom" />
                                    <ErrorMessage name="name" component="p" className="error" />
                                </div>

                                <div>
                                    <Field name="email" type="email" placeholder="Email" />
                                    <ErrorMessage name="email" component="p" className="error" />
                                </div>

                                <div>
                                    <Field name="rating" type="number" min="1" max="5" />
                                    <ErrorMessage name="rating" component="p" className="error" />
                                </div>

                                <div>
                                    <Field name="comment" as="textarea" placeholder="Commentaire" />
                                    <ErrorMessage name="comment" component="p" className="error" />
                                </div>

                                <button type="submit" disabled={!isValid || isSubmitting}>
                                    {isSubmitting ? "Envoi..." : "Valider"}
                                </button>
                            </Form>
                        )}
                    </Formik>

                    <dialog ref={dialogRef}>
                        <h3>Votre vote a été pris en compte ✅</h3>
                        <p><strong>Nom:</strong> {submittedData?.name}</p>
                        <p><strong>Email:</strong> {submittedData?.email}</p>
                        <p><strong>Note:</strong> {submittedData?.rating}</p>
                        <p><strong>Commentaire:</strong> {submittedData?.comment}</p>
                        <button onClick={() => dialogRef.current?.close()}>Fermer</button>
                    </dialog>
                </>
            )}
        </div>
    );
}