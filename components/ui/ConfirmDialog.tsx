"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ConfirmDialogProps {
  open: boolean;
  titre: string;
  message: string;
  labelConfirmer?: string;
  labelAnnuler?: string;
  variantDanger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  titre,
  message,
  labelConfirmer = "Confirmer",
  labelAnnuler = "Annuler",
  variantDanger = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
              variantDanger ? "bg-red-50" : "bg-blue-50"
            }`}
          >
            <AlertTriangle
              className={`h-5 w-5 ${
                variantDanger ? "text-red-600" : "text-blue-600"
              }`}
            />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-gray-900">{titre}</h3>
            <p className="mt-1 text-sm text-gray-600">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onCancel} disabled={loading}>
            {labelAnnuler}
          </Button>
          <Button
            size="sm"
            onClick={onConfirm}
            disabled={loading}
            className={
              variantDanger
                ? "bg-red-600 hover:bg-red-700"
                : ""
            }
          >
            {loading ? "..." : labelConfirmer}
          </Button>
        </div>
      </div>
    </div>
  );
}