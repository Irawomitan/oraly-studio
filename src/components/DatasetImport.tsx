
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, FileText } from 'lucide-react';

interface DatasetItem {
  id: string;
  sentence: string;
}

interface DatasetImportProps {
  onImport: (items: DatasetItem[]) => void;
}

export function DatasetImport({ onImport }: DatasetImportProps) {
  const [pasteData, setPasteData] = useState('');
  
  const handlePasteImport = () => {
    const lines = pasteData.trim().split('\n');
    const items: DatasetItem[] = lines.map((line, index) => {
      // Split by tab or multiple spaces
      const parts = line.split(/\t|\s{2,}/);
      if (parts.length >= 2) {
        return { id: parts[0].trim(), sentence: parts.slice(1).join(' ').trim() };
      }
      return { id: `line-${index + 1}`, sentence: line.trim() };
    });
    
    if (items.length > 0) {
      onImport(items);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const lines = content.trim().split(/\r?\n/);
      const items: DatasetItem[] = lines.map((line, index) => {
        // Try splitting by comma for CSV or tab
        const parts = line.includes('\t') ? line.split('\t') : line.split(',');
        if (parts.length >= 2) {
          return { id: parts[0].trim(), sentence: parts.slice(1).join(' ').trim() };
        }
        return { id: `line-${index + 1}`, sentence: line.trim() };
      });
      onImport(items);
    };
    reader.readAsText(file);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">Initialize Dataset</CardTitle>
        <CardDescription>Upload a spreadsheet or paste your tab-separated text to begin recording.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="paste" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="paste" className="flex items-center gap-2">
              <ClipboardText className="w-4 h-4" /> Paste Data
            </TabsTrigger>
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="w-4 h-4" /> Upload File
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="paste" className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Paste IDs and sentences (ID then TAB then sentence)
              </label>
              <Textarea 
                placeholder="001\tThis is the first sentence to record.\n002\tAnd here is the second one." 
                className="min-h-[200px] font-mono text-sm"
                value={pasteData}
                onChange={(e) => setPasteData(e.target.value)}
              />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white py-6" onClick={handlePasteImport} disabled={!pasteData.trim()}>
              Start Recording Session
            </Button>
          </TabsContent>
          
          <TabsContent value="upload" className="space-y-4">
            <div className="border-2 border-dashed border-muted rounded-lg p-12 text-center flex flex-col items-center gap-4 transition-colors hover:border-primary/50">
              <div className="bg-primary/10 p-4 rounded-full">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">Accepts .csv, .tsv, or .txt files</p>
              </div>
              <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                accept=".csv,.tsv,.txt"
                onChange={handleFileUpload}
              />
              <Button asChild variant="outline" className="mt-2">
                <label htmlFor="file-upload" className="cursor-pointer">Select File</label>
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground italic">
              Ensure the first column is the ID and the second is the sentence.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function ClipboardText({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}
