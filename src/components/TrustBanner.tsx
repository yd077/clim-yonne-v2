import { ShieldCheck, Award, Wrench, CheckCircle } from 'lucide-react';

export default function TrustBanner() {
  return (
    <div className="bg-slate-900 text-slate-300 text-xs py-2.5 relative z-50 hidden lg:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1.5 font-medium text-white">
            <Award className="h-4 w-4 text-cyan-400" />
            Certifié RGE QualiPAC
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            Garantie Décennale
          </span>
          <span className="flex items-center gap-1.5">
            <Wrench className="h-4 w-4 text-cyan-400" />
            Attestation de capacité Fluides
          </span>
        </div>
        <div className="flex items-center space-x-4 font-semibold text-slate-400">
          <span>Partenaires agréés :</span>
          <span className="text-white">DAIKIN</span>
          <span className="text-white">MITSUBISHI ELECTRIC</span>
          <span className="text-white">TOSHIBA</span>
        </div>
      </div>
    </div>
  );
}
