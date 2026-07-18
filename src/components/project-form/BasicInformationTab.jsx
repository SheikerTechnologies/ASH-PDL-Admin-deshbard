import ProjectDetailsSection from './ProjectDetailsSection';
import PricingSection from './PricingSection';
import LocationSection from './LocationSection';
import OverviewSection from './OverviewSection';
import DescriptionSection from './DescriptionSection';
import CoverImageSection from './CoverImageSection';

export default function BasicInformationTab(props) {
  return (
    <div className="space-y-6 animate-fade-in">
      <ProjectDetailsSection {...props} />
      <PricingSection {...props} />
      <LocationSection {...props} />
      <OverviewSection {...props} />
      <DescriptionSection {...props} />
      <CoverImageSection {...props} />
    </div>
  );
}
