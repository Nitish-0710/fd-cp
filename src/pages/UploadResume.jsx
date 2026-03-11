import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUpload from "@/components/FileUpload";
import { Button } from "@/components/ui/button";
import { Loader2, FileText } from "lucide-react";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    // Mock upload + extraction
    await new Promise((r) => setTimeout(r, 1500));
    setExtractedText(
      "John Doe\nSenior Software Engineer\n\nSkills: React, TypeScript, Node.js, Python, AWS, Docker, PostgreSQL, GraphQL\n\nExperience:\n- 5 years at TechCorp as Lead Frontend Developer\n- 3 years at StartupXYZ as Full Stack Engineer\n\nEducation:\n- B.S. Computer Science, MIT"
    );
    setUploading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Upload Resume</h1>
        <p className="text-sm text-muted-foreground mt-1">Upload your PDF resume for AI-powered analysis.</p>
      </div>

      <FileUpload onFileSelect={setFile} />

      {file && !extractedText && (
        <Button onClick={handleUpload} className="w-full gradient-primary border-0 text-primary-foreground" disabled={uploading}>
          {uploading ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Processing...</> : "Upload & Extract"}
        </Button>
      )}

      {extractedText && (
        <div className="space-y-4">
          <div className="bg-card rounded-xl p-6 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">Extracted Text Preview</h3>
            </div>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono bg-secondary rounded-lg p-4">
              {extractedText}
            </pre>
          </div>
          <Button onClick={() => navigate("/analyze")} className="w-full gradient-primary border-0 text-primary-foreground">
            Continue to Job Analysis →
          </Button>
        </div>
      )}
    </div>
  );
};

export default UploadResume;
