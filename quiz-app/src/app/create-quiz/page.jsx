"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "@/lib/client";
import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const supabase = supabaseClient();
  const [question, setQuestion] = useState([
    {
      question: "",
      point: 1,
      correctIndex: "",
      options: ["", "", "", ""],
    },
  ]);

  const addQuestion = () => {
    setQuestion([
      ...question,
      {
        question: "",
        point: 1,
        correctIndex: "",
        options: ["", "", "", ""],
      },
    ]);
  };
  const updateQuestions = (qIndex, field, value) => {
    const updatedQuestions = question.map((question, index) => {
      return index === qIndex ? { ...question, [field]: value } : question;
    });
    setQuestion(updatedQuestions);
  };
  const updatedOptions = (qIndex, oIndex, value) => {
    const updatedOptions = question.map((question, i) =>
      i === qIndex
        ? {
            ...question,
            options: question.options.map((option, o) =>
              o === oIndex ? value : option,
            ),
          }
        : question,
    );
    setQuestion(updatedOptions);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <Card className="mx-auto max-w-2xl space-y-6 p-6">
        <h1 className="text-2xl font-semibold">Create quiz</h1>

        <div className="space-y-2">
          <label className="text-sm font-medium">Quiz name</label>
          <Input placeholder="My first quiz" />
        </div>

        {question.map((q, qIndex) => (
          <div key={qIndex} className="space-y-4 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium">Question {qIndex + 1}</h2>
              {/* {questions.length > 1 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeQuestion(qIndex)}
              >
                Remove
              </Button>
            )} */}
            </div>

            <Input
              placeholder="What is the capital of Mongolia?"
              value={q.question}
              onChange={(e) =>
                updateQuestions(qIndex, "question", e.target.value)
              }
            />

            <div className="flex items-center gap-2">
              <label className="text-sm text-muted-foreground">Points</label>
              <Input
                type="number"
                min="1"
                className="w-24"
                value={q?.point}
                onChange={(e) =>
                  updateQuestions(qIndex, "point", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Pick the correct answer
              </p>
              {q?.options.map((option, oIndex) => (
                <div key={oIndex} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={q?.correctIndex === oIndex}
                    onChange={(e) =>
                      updateQuestions(qIndex, "correctIndex", e.target.value)
                    }
                  />
                  <Input
                    placeholder={`Option ${oIndex + 1}`}
                    value={option}
                    onChange={(e) =>
                      updatedOptions(qIndex, oIndex, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={addQuestion}>
            Add question
          </Button>
        </div>
      </Card>
    </div>
  );
}
