import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import SEO from '@/components/SEO';
import CTASection from '@/components/CTASection';
import { locationGroups } from '@/data/directoryLocations';

type LocationsDirectoryPageProps = {
  groupSlug?: string;
};

export default function LocationsDirectoryPage({ groupSlug }: LocationsDirectoryPageProps) {
  const activeGroup = groupSlug
    ? locationGroups.find((g) => g.slug === groupSlug)
    : undefined;

  if (groupSlug && !activeGroup) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-neutral-900 mb-4">
          Location Group Not Found
        </h1>
        <p className="text-neutral-600 mb-8">
          Please select an alphabetical city group from our main locations directory.
        </p>
        <Link to="/locations" className="btn-primary">
          View All Location Groups
        </Link>
      </div>
    );
  }

  if (activeGroup) {
    return (
      <>
        <SEO
          title={`${activeGroup.label} | Service Locations | Young Electric Inc`}
          description={`Browse local electrical service locations for ${activeGroup.label}. Connect with independent local electrical providers across the United States.`}
          canonicalPath={`/locations/${activeGroup.slug}/`}
        />

        <section className="bg-gradient-to-br from-neutral-900 via-primary-950 to-neutral-900 py-14 lg:py-20 text-white">
          <div className="container-page">
            <nav className="flex items-center gap-2 text-sm text-neutral-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4 text-neutral-500" />
              <Link to="/locations" className="hover:text-white transition-colors">Locations</Link>
              <ChevronRight className="h-4 w-4 text-neutral-500" />
              <span className="text-accent-400 font-medium">{activeGroup.label}</span>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {activeGroup.label}
            </h1>
            <p className="text-neutral-300 max-w-2xl text-base sm:text-lg">
              Select your city below to view local electrical services and connect with a provider in your area ({activeGroup.cities.length} cities).
            </p>
          </div>
        </section>

        <section className="section-padding bg-neutral-50">
          <div className="container-page">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeGroup.cities.map((city) => (
                <a
                  key={city.url}
                  href={city.url}
                  className="card p-5 bg-white hover:border-primary-300 hover:shadow-md transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors block">
                        {city.name}
                      </span>
                      <span className="text-xs text-neutral-500">{city.state}</span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                </a>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link to="/locations" className="btn-outline">
                ← Back to All Location Groups
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </>
    );
  }

  return (
    <>
      <SEO
        title="Service Locations Directory | Young Electric Inc"
        description="Browse our nationwide service locations directory organized alphabetically by city."
        canonicalPath="/locations/"
      />

      <section className="bg-gradient-to-br from-neutral-900 via-primary-950 to-neutral-900 py-14 lg:py-20 text-white">
        <div className="container-page">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Service Locations Directory
          </h1>
          <p className="text-neutral-300 max-w-2xl text-base sm:text-lg">
            Select an alphabetical city group below to find local electrical services in your area.
          </p>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationGroups.map((group) => (
              <Link
                key={group.slug}
                to={`/locations/${group.slug}`}
                className="card p-6 bg-white hover:border-primary-300 hover:shadow-md transition-all flex items-center justify-between group"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                    {group.label}
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    {group.cities.length} cities available
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-neutral-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
