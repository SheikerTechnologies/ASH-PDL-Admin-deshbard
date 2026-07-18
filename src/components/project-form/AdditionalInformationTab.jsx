import React from 'react';
import GallerySection from './GallerySection';
import FloorPlansSection from './FloorPlansSection';
import FeaturesSection from './FeaturesSection';
import ProjectInfoSection from './ProjectInfoSection';
import PaymentSection from './PaymentSection';

export default function AdditionalInformationTab(props) {
return (
<div className="space-y-6 animate-fade-in">
  <GallerySection
    gallery={props.gallery}
    newGalleryImage={props.newGalleryImage}
    handleAddGalleryImage={props.handleAddGalleryImage}
    setNewGalleryImage={props.setNewGalleryImage}
    removeGalleryImage={props.removeGalleryImage}
  />
  <FloorPlansSection
    floorPlans={props.floorPlans}
    planTitle={props.planTitle}
    setPlanTitle={props.setPlanTitle}
    planImage={props.planImage}
    setPlanImage={props.setPlanImage}
    planSize={props.planSize}
    setPlanSize={props.setPlanSize}
    planBedrooms={props.planBedrooms}
    setPlanBedrooms={props.setPlanBedrooms}
    planBathrooms={props.planBathrooms}
    setPlanBathrooms={props.setPlanBathrooms}
    planBalcony={props.planBalcony}
    setPlanBalcony={props.setPlanBalcony}
    planPrice={props.planPrice}
    setPlanPrice={props.setPlanPrice}
    planStatus={props.planStatus}
    setPlanStatus={props.setPlanStatus}
    addFloorPlan={props.addFloorPlan}
    removeFloorPlan={props.removeFloorPlan}
  />
  <FeaturesSection
    features={props.features}
    newFeature={props.newFeature}
    setNewFeature={props.setNewFeature}
    addFeature={props.addFeature}
    removeFeature={props.removeFeature}
  />
  <ProjectInfoSection
    completionDate={props.completionDate}
    setCompletionDate={props.setCompletionDate}
    landArea={props.landArea}
    setLandArea={props.setLandArea}
    buildingHeight={props.buildingHeight}
    setBuildingHeight={props.setBuildingHeight}
    totalFloors={props.totalFloors}
    setTotalFloors={props.setTotalFloors}
    parking={props.parking}
    setParking={props.setParking}
    generator={props.generator}
    setGenerator={props.setGenerator}
    lift={props.lift}
    setLift={props.setLift}
    rajukApproved={props.rajukApproved}
    setRajukApproved={props.setRajukApproved}
  />
  <PaymentSection
    bookingMoney={props.bookingMoney}
    setBookingMoney={props.setBookingMoney}
    installmentAvailable={props.installmentAvailable}
    setInstallmentAvailable={props.setInstallmentAvailable}
    installmentDuration={props.installmentDuration}
    setInstallmentDuration={props.setInstallmentDuration}
  />
</div>
);
}
