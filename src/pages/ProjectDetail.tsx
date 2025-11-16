import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Calendar, ArrowLeft } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  images: string[];
  video_url: string | null;
  completion_date: string | null;
}

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (id) {
      fetchProject(id);
    }
  }, [id]);

  const fetchProject = async (projectId: string) => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();

    if (!error && data) {
      setProject(data);
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <Link to="/#realisations">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux réalisations
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground">
              {project.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{project.location}</span>
                </div>
              )}
              {project.completion_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(project.completion_date).toLocaleDateString("fr-FR")}</span>
                </div>
              )}
            </div>
          </div>

          {project.images && project.images.length > 0 && (
            <div className="space-y-4">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full rounded-lg object-cover aspect-video"
              />
              {project.images.length > 1 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {project.images.slice(1).map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${project.title} ${index + 2}`}
                      className="w-full rounded-lg object-cover aspect-square"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {project.description && (
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold mb-4">Description du projet</h2>
              <p className="text-muted-foreground whitespace-pre-wrap">{project.description}</p>
            </div>
          )}

          {project.video_url && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Vidéo du projet</h2>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={project.video_url}
                  className="w-full h-full"
                  allowFullScreen
                  title={project.title}
                />
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;