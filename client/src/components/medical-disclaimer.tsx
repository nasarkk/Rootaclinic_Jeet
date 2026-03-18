import { AlertTriangle } from "lucide-react";

export function MedicalDisclaimer() {
  return (
    <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-sm text-amber-900 dark:text-amber-200" data-testid="medical-disclaimer">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
        <div>
          <p className="font-semibold mb-1">Medical Disclaimer</p>
          <p>
            The information provided on this page is for educational and informational purposes only and does not constitute medical advice. 
            Individual results may vary. Always consult a qualified healthcare professional before starting any treatment. 
            Roota Hair Clinic's Hair Health Score is an indicative tool and should not be used as a substitute for professional medical diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
}
