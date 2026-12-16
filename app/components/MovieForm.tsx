import Button from "@/app/components/Button";
import Field from "@/app/components/Field";
import TextArea from "@/app/components/TextArea";

type MovieFormProps = {
  action: (form: FormData) => Promise<void>;
  movie?: { title: string; director: string; review: string };
  submitLabel: string;
};

// Formulaire UNIQUE : utilisé pour l'ajout ET la modification
export default function MovieForm(props: MovieFormProps) {
  return (
    <form action={props.action} className="flex flex-col gap-4">
      <Field
        label="Titre"
        name="title"
        defaultValue={props.movie?.title}
        required
      />
      <Field
        label="Réalisateur"
        name="director"
        defaultValue={props.movie?.director}
        required
      />
      <TextArea
        label="Avis"
        name="review"
        defaultValue={props.movie?.review}
        required
      />
      <Button type="submit">{props.submitLabel}</Button>
    </form>
  );
}
