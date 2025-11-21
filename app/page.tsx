import AppHeader from '@/components/app-header';
import DatasetInfo from '@/components/dataset-info';
import ModelPerformance from '@/components/model-performance';
import RealTimeDetection from '@/components/real-time-detection';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-12">
          <div className="rounded-xl bg-card text-card-foreground shadow lg:col-span-7">
            <RealTimeDetection />
          </div>
          <div className="space-y-4 md:space-y-8 lg:col-span-5">
            <ModelPerformance />
            <DatasetInfo />
          </div>
        </div>
      </main>
    </div>
  );
}
