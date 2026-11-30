"use client";

import { useActionState } from "react";
import { TextField, TextAreaField, CheckboxField, FormError, FormSuccess } from "@/components/admin/fields";
import CategoryField from "@/components/admin/CategoryField";
import SubmitButton from "@/components/admin/SubmitButton";
import GalleryImageField from "@/components/admin/GalleryImageField";
import { createProjectAction, type ProjectFormState } from "../actions";

const initialState: ProjectFormState = { error: null, success: null };

export default function NewProjectForm({ categories }: { categories: string[] }) {
  const [state, formAction] = useActionState(createProjectAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <TextField label="Title" name="title" required />
      <TextField label="Slug" name="slug" required placeholder="e.g. modern-kitchen" />
      <CategoryField categories={categories} />
      <TextField label="Client" name="client" />
      <TextField label="Tags (comma separated)" name="tags" placeholder="e.g. Kitchen, Renovation" />
      <TextField label="Project Date" name="project_date" type="date" />
      <TextField label="External Link" name="external_link" type="url" />
      <TextAreaField label="Description" name="description" required rows={6} />
      <GalleryImageField label="Gallery images" />
      <TextField label="Sort Order" name="sort_order" type="number" defaultValue={0} />
      <CheckboxField label="Published" name="is_published" defaultChecked />
      <CheckboxField label="Show on Homepage" name="show_on_home" />

      <FormError error={state.error} />
      <FormSuccess message={state.success} />

      <SubmitButton>Create Project</SubmitButton>
    </form>
  );
}
