import { useReducer, useEffect, useCallback } from 'react';

const DEFAULTS = {
  title: '', slug: '', projectCode: '', status: 'Ongoing',
  shortDescription: '', description: '', coverImage: '',
  country: 'Bangladesh', city: 'Dhaka', area: '',
  sector: '', road: '', address: '',
  sizeMin: 1200, sizeMax: 2500, sizeUnit: 'sqft',
  bedroomsMin: 3, bedroomsMax: 4,
  bathroomsMin: 3, bathroomsMax: 4,
  totalUnits: 24, availableUnits: 12,
  completionDate: '2027-12-31', developer: '',
  landArea: '', buildingHeight: 'G+9', totalFloors: 10,
  parking: 'Available', generator: '24/7 Backup', lift: '1 Lift',
  rajukApproved: true,
  features: ['24/7 Security', 'Power Backup', 'Water Supply'],
  floorPlans: [], gallery: [],
  startingPrice: 15000000, maxPrice: 30000000,
  bookingMoney: 1000000, installmentAvailable: true,
  installmentDuration: '36 Months',
  newFeature: '', newGalleryImage: '',
  planTitle: '', planImage: '', planSize: 1500,
  planBedrooms: 3, planBathrooms: 3, planBalcony: 2,
  planPrice: 15000000, planStatus: 'Available',
};

function buildInitialState() {
  return {
    activeSection: 'basic',
    validationError: '',
    ...DEFAULTS,
    projectCode: `APX-${Math.floor(100 + Math.random() * 900)}`,
  };
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET':
      return { ...state, [action.field]: action.value };

    case 'SET_TITLE': {
      const slug = action.value.toLowerCase().trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      return { ...state, title: action.value, slug };
    }

    case 'ADD_FEATURE': {
      const trimmed = state.newFeature.trim();
      if (!trimmed || state.features.includes(trimmed)) return state;
      return { ...state, features: [...state.features, trimmed], newFeature: '' };
    }

    case 'REMOVE_FEATURE':
      return { ...state, features: state.features.filter((_, i) => i !== action.index) };

    case 'ADD_GALLERY_IMAGE': {
      if (!action.url || state.gallery.includes(action.url)) return state;
      return { ...state, gallery: [...state.gallery, action.url] };
    }

    case 'REMOVE_GALLERY_IMAGE':
      return { ...state, gallery: state.gallery.filter((_, i) => i !== action.index) };

    case 'ADD_FLOOR_PLAN': {
      if (!state.planTitle.trim()) { alert('Floor plan title is required.'); return state; }
      if (!state.planImage) { alert('Floor plan image upload is required.'); return state; }
      const newPlan = {
        id: `plan-${Date.now()}`,
        title: state.planTitle.trim(),
        image: state.planImage,
        size: state.planSize,
        bedrooms: state.planBedrooms,
        bathrooms: state.planBathrooms,
        balcony: state.planBalcony,
        price: state.planPrice,
        status: state.planStatus,
      };
      return {
        ...state,
        floorPlans: [...state.floorPlans, newPlan],
        planTitle: '', planImage: '', planSize: 1500,
        planBedrooms: 3, planBathrooms: 3, planBalcony: 2,
        planPrice: 15000000, planStatus: 'Available',
      };
    }

    case 'REMOVE_FLOOR_PLAN':
      return { ...state, floorPlans: state.floorPlans.filter(p => p.id !== action.id) };

    case 'RESET':
      return buildInitialState();

    case 'LOAD_PROJECT': {
      const p = action.project;
      return {
        ...state,
        title: p.title || '',
        slug: p.slug || '',
        projectCode: p.projectCode || '',
        status: p.status || 'Ongoing',
        shortDescription: p.shortDescription || '',
        description: p.description || '',
        coverImage: p.coverImage || '',
        country: p.location?.country || 'Bangladesh',
        city: p.location?.city || 'Dhaka',
        area: p.location?.area || '',
        sector: p.location?.sector || '',
        road: p.location?.road || '',
        address: p.location?.address || '',
        sizeMin: p.overview?.size?.min || 1000,
        sizeMax: p.overview?.size?.max || 3000,
        sizeUnit: p.overview?.size?.unit || 'sqft',
        bedroomsMin: p.overview?.bedrooms?.min || 2,
        bedroomsMax: p.overview?.bedrooms?.max || 5,
        bathroomsMin: p.overview?.bathrooms?.min || 2,
        bathroomsMax: p.overview?.bathrooms?.max || 5,
        totalUnits: p.overview?.totalUnits || 1,
        availableUnits: p.overview?.availableUnits || 1,
        completionDate: p.projectInfo?.completionDate || '',
        developer: p.projectInfo?.developer || '',
        landArea: p.projectInfo?.landArea || '',
        buildingHeight: p.projectInfo?.buildingHeight || '',
        totalFloors: p.projectInfo?.totalFloors || 1,
        parking: p.projectInfo?.parking || '',
        generator: p.projectInfo?.generator || '',
        lift: p.projectInfo?.lift || '',
        rajukApproved: p.projectInfo?.rajukApproved !== false,
        features: p.features || [],
        floorPlans: p.floorPlans || [],
        gallery: p.gallery || [],
        startingPrice: p.pricing?.startingPrice || 0,
        maxPrice: p.pricing?.maxPrice || 0,
        bookingMoney: p.pricing?.bookingMoney || 0,
        installmentAvailable: p.pricing?.installmentAvailable !== false,
        installmentDuration: p.pricing?.installmentDuration || '',
        validationError: '',
      };
    }

    default:
      return state;
  }
}

export default function useProjectForm(projectToEdit) {
  const [state, dispatch] = useReducer(formReducer, null, buildInitialState);

  useEffect(() => {
    if (projectToEdit) {
      dispatch({ type: 'LOAD_PROJECT', project: projectToEdit });
    } else {
      dispatch({ type: 'RESET' });
    }
  }, [projectToEdit]);

  const setActiveSection = useCallback((v) => dispatch({ type: 'SET', field: 'activeSection', value: v }), []);
  const setValidationError = useCallback((v) => dispatch({ type: 'SET', field: 'validationError', value: v }), []);
  const setTitle = useCallback((v) => dispatch({ type: 'SET_TITLE', value: v }), []);
  const setSlug = useCallback((v) => dispatch({ type: 'SET', field: 'slug', value: v }), []);
  const setProjectCode = useCallback((v) => dispatch({ type: 'SET', field: 'projectCode', value: v }), []);
  const setStatus = useCallback((v) => dispatch({ type: 'SET', field: 'status', value: v }), []);
  const setShortDescription = useCallback((v) => dispatch({ type: 'SET', field: 'shortDescription', value: v }), []);
  const setDescription = useCallback((v) => dispatch({ type: 'SET', field: 'description', value: v }), []);
  const setCoverImage = useCallback((v) => dispatch({ type: 'SET', field: 'coverImage', value: v }), []);
  const setCountry = useCallback((v) => dispatch({ type: 'SET', field: 'country', value: v }), []);
  const setCity = useCallback((v) => dispatch({ type: 'SET', field: 'city', value: v }), []);
  const setArea = useCallback((v) => dispatch({ type: 'SET', field: 'area', value: v }), []);
  const setSector = useCallback((v) => dispatch({ type: 'SET', field: 'sector', value: v }), []);
  const setRoad = useCallback((v) => dispatch({ type: 'SET', field: 'road', value: v }), []);
  const setAddress = useCallback((v) => dispatch({ type: 'SET', field: 'address', value: v }), []);
  const setSizeMin = useCallback((v) => dispatch({ type: 'SET', field: 'sizeMin', value: v }), []);
  const setSizeMax = useCallback((v) => dispatch({ type: 'SET', field: 'sizeMax', value: v }), []);
  const setSizeUnit = useCallback((v) => dispatch({ type: 'SET', field: 'sizeUnit', value: v }), []);
  const setBedroomsMin = useCallback((v) => dispatch({ type: 'SET', field: 'bedroomsMin', value: v }), []);
  const setBedroomsMax = useCallback((v) => dispatch({ type: 'SET', field: 'bedroomsMax', value: v }), []);
  const setBathroomsMin = useCallback((v) => dispatch({ type: 'SET', field: 'bathroomsMin', value: v }), []);
  const setBathroomsMax = useCallback((v) => dispatch({ type: 'SET', field: 'bathroomsMax', value: v }), []);
  const setTotalUnits = useCallback((v) => dispatch({ type: 'SET', field: 'totalUnits', value: v }), []);
  const setAvailableUnits = useCallback((v) => dispatch({ type: 'SET', field: 'availableUnits', value: v }), []);
  const setCompletionDate = useCallback((v) => dispatch({ type: 'SET', field: 'completionDate', value: v }), []);
  const setDeveloper = useCallback((v) => dispatch({ type: 'SET', field: 'developer', value: v }), []);
  const setLandArea = useCallback((v) => dispatch({ type: 'SET', field: 'landArea', value: v }), []);
  const setBuildingHeight = useCallback((v) => dispatch({ type: 'SET', field: 'buildingHeight', value: v }), []);
  const setTotalFloors = useCallback((v) => dispatch({ type: 'SET', field: 'totalFloors', value: v }), []);
  const setParking = useCallback((v) => dispatch({ type: 'SET', field: 'parking', value: v }), []);
  const setGenerator = useCallback((v) => dispatch({ type: 'SET', field: 'generator', value: v }), []);
  const setLift = useCallback((v) => dispatch({ type: 'SET', field: 'lift', value: v }), []);
  const setRajukApproved = useCallback((v) => dispatch({ type: 'SET', field: 'rajukApproved', value: v }), []);
  const setNewFeature = useCallback((v) => dispatch({ type: 'SET', field: 'newFeature', value: v }), []);
  const setPlanTitle = useCallback((v) => dispatch({ type: 'SET', field: 'planTitle', value: v }), []);
  const setPlanImage = useCallback((v) => dispatch({ type: 'SET', field: 'planImage', value: v }), []);
  const setPlanSize = useCallback((v) => dispatch({ type: 'SET', field: 'planSize', value: v }), []);
  const setPlanBedrooms = useCallback((v) => dispatch({ type: 'SET', field: 'planBedrooms', value: v }), []);
  const setPlanBathrooms = useCallback((v) => dispatch({ type: 'SET', field: 'planBathrooms', value: v }), []);
  const setPlanBalcony = useCallback((v) => dispatch({ type: 'SET', field: 'planBalcony', value: v }), []);
  const setPlanPrice = useCallback((v) => dispatch({ type: 'SET', field: 'planPrice', value: v }), []);
  const setPlanStatus = useCallback((v) => dispatch({ type: 'SET', field: 'planStatus', value: v }), []);
  const setNewGalleryImage = useCallback((v) => dispatch({ type: 'SET', field: 'newGalleryImage', value: v }), []);
  const setStartingPrice = useCallback((v) => dispatch({ type: 'SET', field: 'startingPrice', value: v }), []);
  const setMaxPrice = useCallback((v) => dispatch({ type: 'SET', field: 'maxPrice', value: v }), []);
  const setBookingMoney = useCallback((v) => dispatch({ type: 'SET', field: 'bookingMoney', value: v }), []);
  const setInstallmentAvailable = useCallback((v) => dispatch({ type: 'SET', field: 'installmentAvailable', value: v }), []);
  const setInstallmentDuration = useCallback((v) => dispatch({ type: 'SET', field: 'installmentDuration', value: v }), []);

  const addFeature = useCallback(() => dispatch({ type: 'ADD_FEATURE' }), []);
  const removeFeature = useCallback((idx) => dispatch({ type: 'REMOVE_FEATURE', index: idx }), []);
  const handleAddGalleryImage = useCallback((url) => dispatch({ type: 'ADD_GALLERY_IMAGE', url }), []);
  const removeGalleryImage = useCallback((idx) => dispatch({ type: 'REMOVE_GALLERY_IMAGE', index: idx }), []);
  const addFloorPlan = useCallback(() => dispatch({ type: 'ADD_FLOOR_PLAN' }), []);
  const removeFloorPlan = useCallback((id) => dispatch({ type: 'REMOVE_FLOOR_PLAN', id }), []);

  const validate = useCallback(() => {
    if (!state.title.trim() || !state.projectCode.trim() || !state.area.trim() || !state.developer.trim()) {
      dispatch({ type: 'SET', field: 'validationError', value: 'Please complete all mandatory fields: Title, Project Code, Area, and Developer.' });
      dispatch({ type: 'SET', field: 'activeSection', value: 'basic' });
      return false;
    }
    return true;
  }, [state.title, state.projectCode, state.area, state.developer]);

  const buildPayload = useCallback(() => ({
    id: projectToEdit ? projectToEdit.id : `proj-${Date.now()}`,
    title: state.title.trim(),
    slug: state.slug || 'unnamed-project',
    projectCode: state.projectCode.trim().toUpperCase(),
    status: state.status,
    shortDescription: state.shortDescription.trim() || `Modern development in ${state.area}.`,
    description: state.description.trim() || `Comprehensive listing in the region of ${state.area}.`,
    location: {
      country: state.country, city: state.city,
      area: state.area.trim(),
      sector: state.sector.trim(),
      road: state.road.trim(),
      address: state.address.trim() || `${state.area}, ${state.city}`,
    },
    coverImage: state.coverImage || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    gallery: state.gallery,
    overview: {
      size: { min: Number(state.sizeMin), max: Number(state.sizeMax), unit: state.sizeUnit || 'sqft' },
      bedrooms: { min: Number(state.bedroomsMin), max: Number(state.bedroomsMax) },
      bathrooms: { min: Number(state.bathroomsMin), max: Number(state.bathroomsMax) },
      totalUnits: Number(state.totalUnits),
      availableUnits: Number(state.availableUnits),
    },
    projectInfo: {
      completionDate: state.completionDate,
      developer: state.developer.trim(),
      landArea: state.landArea.trim() || 'Not Specified',
      buildingHeight: state.buildingHeight.trim() || 'Not Specified',
      totalFloors: Number(state.totalFloors),
      parking: state.parking.trim() || 'Available',
      generator: state.generator.trim() || 'Backup Generator',
      lift: state.lift.trim() || 'Transit Lift',
      rajukApproved: state.rajukApproved,
    },
    features: state.features,
    floorPlans: state.floorPlans,
    pricing: {
      startingPrice: Number(state.startingPrice),
      maxPrice: Number(state.maxPrice),
      bookingMoney: Number(state.bookingMoney),
      installmentAvailable: state.installmentAvailable,
      installmentDuration: state.installmentAvailable ? state.installmentDuration.trim() : 'N/A',
    },
    createdAt: projectToEdit ? projectToEdit.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }), [projectToEdit, state]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    dispatch({ type: 'SET', field: 'validationError', value: '' });
    if (validate()) return buildPayload();
    return null;
  }, [validate, buildPayload]);

  return {
    activeSection: state.activeSection, setActiveSection,
    validationError: state.validationError, setValidationError,
    title: state.title, setTitle, slug: state.slug, setSlug,
    projectCode: state.projectCode, setProjectCode,
    status: state.status, setStatus,
    shortDescription: state.shortDescription, setShortDescription,
    description: state.description, setDescription,
    coverImage: state.coverImage, setCoverImage,
    country: state.country, setCountry,
    city: state.city, setCity,
    area: state.area, setArea,
    sector: state.sector, setSector,
    road: state.road, setRoad,
    address: state.address, setAddress,
    sizeMin: state.sizeMin, setSizeMin,
    sizeMax: state.sizeMax, setSizeMax,
    sizeUnit: state.sizeUnit, setSizeUnit,
    bedroomsMin: state.bedroomsMin, setBedroomsMin,
    bedroomsMax: state.bedroomsMax, setBedroomsMax,
    bathroomsMin: state.bathroomsMin, setBathroomsMin,
    bathroomsMax: state.bathroomsMax, setBathroomsMax,
    totalUnits: state.totalUnits, setTotalUnits,
    availableUnits: state.availableUnits, setAvailableUnits,
    completionDate: state.completionDate, setCompletionDate,
    developer: state.developer, setDeveloper,
    landArea: state.landArea, setLandArea,
    buildingHeight: state.buildingHeight, setBuildingHeight,
    totalFloors: state.totalFloors, setTotalFloors,
    parking: state.parking, setParking,
    generator: state.generator, setGenerator,
    lift: state.lift, setLift,
    rajukApproved: state.rajukApproved, setRajukApproved,
    features: state.features, newFeature: state.newFeature, setNewFeature,
    addFeature, removeFeature,
    floorPlans: state.floorPlans,
    planTitle: state.planTitle, setPlanTitle,
    planImage: state.planImage, setPlanImage,
    planSize: state.planSize, setPlanSize,
    planBedrooms: state.planBedrooms, setPlanBedrooms,
    planBathrooms: state.planBathrooms, setPlanBathrooms,
    planBalcony: state.planBalcony, setPlanBalcony,
    planPrice: state.planPrice, setPlanPrice,
    planStatus: state.planStatus, setPlanStatus,
    addFloorPlan, removeFloorPlan,
    gallery: state.gallery,
    newGalleryImage: state.newGalleryImage, setNewGalleryImage,
    handleAddGalleryImage, removeGalleryImage,
    startingPrice: state.startingPrice, setStartingPrice,
    maxPrice: state.maxPrice, setMaxPrice,
    bookingMoney: state.bookingMoney, setBookingMoney,
    installmentAvailable: state.installmentAvailable, setInstallmentAvailable,
    installmentDuration: state.installmentDuration, setInstallmentDuration,
    handleSubmit,
  };
}
