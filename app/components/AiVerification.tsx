import { Loader2, CheckCircle } from 'lucide-react';

export const AIVerification = ({ status }: { status: 'processing' | 'success' }) => {
  return (
    <div className="text-center py-8">
      {status === 'processing' ? (
        <>
          <Loader2 className="w-12 h-12 text-primary-500 animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-bold text-neutral-900">Verifying Document</h3>
          <p className="text-neutral-500 text-sm mt-2">Claude Sonnet is analyzing your 501(c)(3) form...</p>
        </>
      ) : (
        <>
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">Verified</h3>
          <p className="text-green-700 text-sm mt-2 bg-green-50 py-1 px-3 rounded-full inline-block">
            Confidence Score: 98%
          </p>
        </>
      )}
    </div>
  );
};