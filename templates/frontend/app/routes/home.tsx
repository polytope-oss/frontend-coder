import type { Route } from "./+types/home";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "~/components/ui/card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Polytope Frontend-Coder App" },
    { name: "description", content: "Welcome to your new app" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            Welcome
          </CardTitle>
          <CardDescription>
            Replace this file with your desired landing page.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Edit <code className="bg-gray-100 dark:bg-gray-700 px-1 rounded">app/routes/home.tsx</code> to get started.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
