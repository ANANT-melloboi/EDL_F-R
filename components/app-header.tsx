import { VisageInsightsLogo } from '@/components/icons';

const AppHeader = () => {
  return (
    <header className="flex items-center gap-4 border-b bg-card p-4">
      <div className="flex items-center gap-2">
        <VisageInsightsLogo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
          Visage Insights
        </h1>
      </div>
    </header>
  );
};

export default AppHeader;
