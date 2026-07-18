import React from 'react';
import ProjectDetailsSection from './ProjectDetailsSection';
import PricingSection from './PricingSection';
import LocationSection from './LocationSection';
import OverviewSection from './OverviewSection';
import DescriptionSection from './DescriptionSection';
import CoverImageSection from './CoverImageSection';

export default function BasicInformationTab(props) {
return (
<div className="space-y-6 animate-fade-in">
  <ProjectDetailsSection
    title={props.title}
    setTitle={props.setTitle}
    slug={props.slug}
    projectCode={props.projectCode}
    setProjectCode={props.setProjectCode}
    status={props.status}
    setStatus={props.setStatus}
    developer={props.developer}
    setDeveloper={props.setDeveloper}
  />
  <PricingSection
    startingPrice={props.startingPrice}
    setStartingPrice={props.setStartingPrice}
    maxPrice={props.maxPrice}
    setMaxPrice={props.setMaxPrice}
  />
  <LocationSection
    country={props.country}
    setCountry={props.setCountry}
    city={props.city}
    setCity={props.setCity}
    area={props.area}
    setArea={props.setArea}
    sector={props.sector}
    setSector={props.setSector}
    road={props.road}
    setRoad={props.setRoad}
    address={props.address}
    setAddress={props.setAddress}
  />
  <OverviewSection
    sizeMin={props.sizeMin}
    setSizeMin={props.setSizeMin}
    sizeMax={props.sizeMax}
    setSizeMax={props.setSizeMax}
    sizeUnit={props.sizeUnit}
    setSizeUnit={props.setSizeUnit}
    bedroomsMin={props.bedroomsMin}
    setBedroomsMin={props.setBedroomsMin}
    bedroomsMax={props.bedroomsMax}
    setBedroomsMax={props.setBedroomsMax}
    bathroomsMin={props.bathroomsMin}
    setBathroomsMin={props.setBathroomsMin}
    bathroomsMax={props.bathroomsMax}
    setBathroomsMax={props.setBathroomsMax}
    totalUnits={props.totalUnits}
    setTotalUnits={props.setTotalUnits}
    availableUnits={props.availableUnits}
    setAvailableUnits={props.setAvailableUnits}
  />
  <DescriptionSection
    shortDescription={props.shortDescription}
    setShortDescription={props.setShortDescription}
    description={props.description}
    setDescription={props.setDescription}
  />
  <CoverImageSection
    coverImage={props.coverImage}
    setCoverImage={props.setCoverImage}
  />
</div>
);
}
