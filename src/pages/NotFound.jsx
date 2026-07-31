import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>404 Page Not Found — Government Tourism</title>
      </Helmet>

      <div className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-[#061917] px-4 text-center">
        <div className="glass-panel p-8 sm:p-14 rounded-3xl border border-amber-500/30 max-w-lg w-full space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30 animate-bounce">
            <Compass className="w-10 h-10" />
          </div>

          <h1 className="text-6xl font-serif-heading font-extrabold text-white text-gradient-gold">
            404
          </h1>

          <h2 className="text-2xl font-bold text-white">Destination Off The Map</h2>

          <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed">
            The page or attraction you are looking for has been relocated or does not exist on our navigation radar.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Button
              variant="primary"
              size="md"
              icon={Home}
              onClick={() => navigate('/')}
            >
              Return Home
            </Button>
            <Button
              variant="secondary"
              size="md"
              icon={ArrowLeft}
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
