import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

interface Project {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  images: string[];
  video_url: string | null;
  completion_date: string | null;
}

interface ProjectFormProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectForm = ({ project, onClose }: ProjectFormProps) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    video_url: "",
    completion_date: "",
    images: [] as string[],
  });

  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || "",
        description: project.description || "",
        location: project.location || "",
        video_url: project.video_url || "",
        completion_date: project.completion_date || "",
        images: project.images || [],
      });
    }
  }, [project]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles(selectedFiles);
  };

  const uploadImages = async (): Promise<string[]> => {
    const urls: string[] = [];

    for (const file of files) {
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `${crypto.randomUUID()}.${ext}`;
      const filePath = `projects/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("project-images") // ⚠️ nom du bucket pour les projets
        .upload(filePath, file);

      if (uploadError) {
        console.error("Upload error:", uploadError);
        toast.error(
          `Erreur lors de l'upload: ${uploadError.message || "inconnue"}`
        );
        throw uploadError;
      }

      const { data } = supabase.storage
        .from("project-images")
        .getPublicUrl(filePath);

      urls.push(data.publicUrl);
    }

    return urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let newImageUrls: string[] = [];
      if (files.length > 0) {
        newImageUrls = await uploadImages();
      }

      const allImages = [...formData.images, ...newImageUrls];

      const dataToSave = {
        title: formData.title,
        description: formData.description || null,
        location: formData.location || null,
        video_url: formData.video_url || null,
        completion_date: formData.completion_date || null,
        images: allImages,
      };

      let error;
      if (project) {
        ({ error } = await supabase
          .from("projects")
          .update(dataToSave)
          .eq("id", project.id));
      } else {
        ({ error } = await supabase.from("projects").insert([dataToSave]));
      }

      if (error) {
        console.error("DB error:", error);
        toast.error("Erreur lors de l'enregistrement");
        setIsSubmitting(false);
        return;
      }

      toast.success(project ? "Réalisation mise à jour" : "Réalisation créée");
      onClose();
    } catch (err) {
      console.error("Erreur globale:", err);
      toast.error("Erreur pendant l'enregistrement");
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>
          {project ? "Modifier la réalisation" : "Nouvelle réalisation"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Titre *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Localisation</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="completion_date">Date de réalisation</Label>
              <Input
                id="completion_date"
                type="date"
                value={formData.completion_date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    completion_date: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="video_url">Lien vidéo (YouTube, etc.)</Label>
            <Input
              id="video_url"
              value={formData.video_url}
              onChange={(e) =>
                setFormData({ ...formData, video_url: e.target.value })
              }
            />
          </div>

          {/* Aperçu des images existantes */}
          {formData.images.length > 0 && (
            <div className="space-y-2">
              <Label>Images existantes</Label>
              <div className="flex flex-wrap gap-2">
                {formData.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Image ${i + 1}`}
                    className="w-20 h-20 object-cover rounded border"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upload de nouvelles images */}
          <div className="space-y-2">
            <Label htmlFor="images">Ajouter des photos</Label>
            <input
              id="images"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="mt-1 block w-full text-sm text-muted-foreground
                         file:mr-4 file:py-2 file:px-4
                         file:rounded-md file:border-0
                         file:text-sm file:font-semibold
                         file:bg-primary file:text-primary-foreground
                         hover:file:bg-primary/90"
            />
            {files.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {files.length} image(s) sélectionnée(s)
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enregistrement..." : "Enregistrer"}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectForm;
