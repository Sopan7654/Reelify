"use client";

// import VideoUploadForm from "./components/VideoUploadForm";
import VideoFeed from "./components/VideoFeed";
import { IVideo } from "@/Models/Video"; 
import {apiClient} from "../lib/api-client";
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/Components/Ui/card";
import { AspectRatio } from "@/Components/Ui/aspect-ratio";



const fetchVideos = async (): Promise<IVideo[]> => {
  const data = await apiClient.getVideos() as Promise<IVideo[]> ;
  return data;
};
export default function Home() {

  const {
    data: videos = [],
    isLoading,
  } = useQuery<IVideo[]>({
    queryKey: ['videos'],
    queryFn: fetchVideos,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Videos</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="p-0">
                  <AspectRatio ratio={9/16}>
                    <div className="w-full h-full bg-muted animate-pulse" />
                  </AspectRatio>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-muted-foreground">
            Drop your videos and make things interesting!
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white/5 p-6">
      <div className="max-w-6xl mx-auto ">
        <h1 className="text-3xl font-bold mb-8">Videos</h1>
          <VideoFeed videos={videos} />    

        </div>
      </div>
      
  );
};