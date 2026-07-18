import GallerySection from './GallerySection';
import FloorPlansSection from './FloorPlansSection';
import FeaturesSection from './FeaturesSection';
import ProjectInfoSection from './ProjectInfoSection';
import PaymentSection from './PaymentSection';

export default function AdditionalInformationTab(props) {
  return (
    <div className="space-y-6 animate-fade-in">
      <GallerySection {...props} />
      <FloorPlansSection {...props} />
      <FeaturesSection {...props} />
      <ProjectInfoSection {...props} />
      <PaymentSection {...props} />
    </div>
  );
}
