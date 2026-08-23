import leadwayLogo from '../../assets/logos/leadway.svg';
import allianzLogo from '../../assets/logos/allianz-logo.svg';
import aiicoLogo from '../../assets/logos/aiico.svg';
import axaLogo from '../../assets/logos/axa-logo.svg';
import mycoverLogo from '../../assets/logos/mycover.svg';
import hygiaHealthLogo from '../../assets/logos/hygia-health.svg';
import suvImage from '../../assets/images/suv.svg';
import saloonMaxiImage from '../../assets/images/saloon-maxi.svg';
import saloonMidiImage from '../../assets/images/saloon-midi.svg';
import busImage from '../../assets/images/bus.svg';
import documentsLogo from '../../assets/icons/documents-logo.svg';
import insurpassLogo from '../../assets/logos/insurpass.svg';

export { suvImage };
export type AutoInsurancePlan = {
	id: string;
	name: string;
	logo: string;
	rate: string;
	rateLabel: string;
	ctaLabel: string;
};

export type HealthInsurancePlan = {
	id: string;
	name: string;
	logo: string;
	price: string;
	priceUnit: string;
	ctaLabel: string;
};

export type CheckoutFormData = {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	dob: string;
	address: string;
	vehicleMake: string;
	vehicleModel: string;
	year: string;
	color: string;
	engineNumber: string;
	chasisNumber: string;
	plateNumber: string;
	milesKm: string;
};

export const emptyCheckoutFormData: CheckoutFormData = {
	firstName: '',
	lastName: '',
	email: '',
	phone: '',
	dob: '',
	address: '',
	vehicleMake: '',
	vehicleModel: '',
	year: '',
	color: '',
	engineNumber: '',
	chasisNumber: '',
	plateNumber: '',
	milesKm: '',
};

export type InsurancePlan = AutoInsurancePlan | HealthInsurancePlan;

export type CategoryInfo = {
	category: string;
};

export type ProductCategory =
	| 'Auto Insurance'
	| 'Vehicle Registration'
	| 'Documents Renewal'
	| 'Health Insurance';

export type Product = {
	id: number;
	title: string;
	category: ProductCategory;
	subtitle?: string;
	price: string;
	image: string;
	imageType?: 'logo' | 'photo';
	cta: string;
	badge?: string;
};

export const categories = [
	'All Categories',
	'Auto Insurance',
	'Health Insurance',
	'Documents Renewal',
	'Register your vehicle',
];

export const products: Product[] = [
	{
		id: 1,
		title: 'Leadway Auto Insurance',
		category: 'Auto Insurance',
		subtitle: 'Starting from',
		price: '2.25% premium / per annum',
		image: leadwayLogo,
		imageType: 'logo',
		cta: 'View plans',
	},
	{
		id: 2,
		title: 'Allianz Auto Insurance',
		category: 'Auto Insurance',
		subtitle: 'Starting from',
		price: '2.50% premium / per annum',
		image: allianzLogo,
		imageType: 'logo',
		cta: 'View plans',
	},
	{
		id: 3,
		title: 'AIICO Auto Insurance',
		category: 'Auto Insurance',
		subtitle: 'Starting from',
		price: '2.50% premium / per annum',
		image: aiicoLogo,
		imageType: 'logo',
		cta: 'View plans',
	},
	{
		id: 4,
		title: 'SUV / JEEP / Crossover',
		category: 'Vehicle Registration',
		subtitle: 'Registration',
		price: '₦61,600 – ₦120,400',
		image: suvImage,
		cta: 'Register now',
	},
	{
		id: 5,
		title: 'Saloon car maxi',
		category: 'Vehicle Registration',
		subtitle: 'Registration',
		price: '₦51,900 – ₦59,000',
		image: saloonMaxiImage,
		cta: 'Register now',
	},
	{
		id: 6,
		title: 'Toyota Corolla',
		category: 'Vehicle Registration',
		subtitle: 'Registration',
		price: '₦51,900 – ₦59,000',
		image: saloonMidiImage,
		cta: 'Register now',
	},
	{
		id: 7,
		title: 'Vehicle papers renewal',
		category: 'Documents Renewal',
		subtitle: 'Toyota Corolla',
		price: '₦11,600 – ₦20,000',
		image: documentsLogo,
		imageType: 'logo',
		cta: 'View details',
	},
	{
		id: 8,
		title: 'Drivers license renewal',
		category: 'Documents Renewal',
		subtitle: 'Renewal',
		price: '₦23,000 – ₦28,000',
		image: documentsLogo,
		imageType: 'logo',
		cta: 'View details',
	},
	{
		id: 9,
		title: 'Vehicle paper renewals',
		category: 'Documents Renewal',
		subtitle: 'BUS',
		price: '₦24,545 – ₦54,465',
		image: busImage,
		cta: 'Register now',
	},
	{
		id: 10,
		title: 'HYGEIA Micro Health',
		category: 'Health Insurance',
		subtitle: 'Starting from',
		price: '₦1,500 / per month',
		image: axaLogo,
		imageType: 'logo',
		cta: 'View coverage',
	},
	{
		id: 11,
		title: 'AXA Mansard Easy Care',
		category: 'Health Insurance',
		subtitle: 'Starting from',
		price: '₦15,000 / per annum',
		image: axaLogo,
		imageType: 'logo',
		cta: 'View coverage',
	},
	{
		id: 12,
		title: 'MyCoverGenius Flexi Care',
		category: 'Health Insurance',
		subtitle: 'Starting from',
		price: '₦1,600 / per month',
		image: mycoverLogo,
		imageType: 'logo',
		cta: 'View coverage',
	},
];

export const sections: ProductCategory[] = [
	'Auto Insurance',
	'Vehicle Registration',
	'Documents Renewal',
	'Health Insurance',
];

export const filterGroups = [
	{
		title: 'Type',
		options: ['Personal use', 'Corporate use', 'Commercial use'],
	},
	{
		title: 'Rates',
		options: [
			'Comprehensive',
			'Non comprehensive',
			'Third party private',
			'Third party public',
			'Others',
		],
	},
	{
		title: 'Price',
		options: [
			'Under ₦10,000',
			'₦10,000 – ₦50,000',
			'₦10,000 – ₦20,000',
			'₦20,000 – ₦30,000',
			'Over ₦50,000',
		],
	},
];

export const plans: AutoInsurancePlan[] = [
	{
		id: 'allianz',
		name: 'Allianz Insurance',
		logo: allianzLogo,
		rate: '2.5%',
		rateLabel: 'per annum',
		ctaLabel: 'Choose a plan',
	},
	{
		id: 'axa-mansard',
		name: 'AXA Mansard Auto Insurance',
		logo: axaLogo,
		rate: '4.75%',
		rateLabel: 'Premium',
		ctaLabel: 'Choose plan',
	},
	{
		id: 'insurpass',
		name: 'Insurpass Auto Insurance',
		logo: insurpassLogo,
		rate: '4%',
		rateLabel: 'Diamond',
		ctaLabel: 'Choose plan',
	},
	{
		id: 'leadway',
		name: 'Leadway Auto Insurance',
		logo: leadwayLogo,
		rate: '3.5%',
		rateLabel: 'Comprehensive',
		ctaLabel: 'Choose plan',
	},
];

export type AutoInsuranceFeature = {
	primary: string;
	secondary?: string;
	inline?: boolean;
	items?: string[];
};

export type AutoInsuranceRate = {
	id: string;
	label: string;
	price: string;
	priceUnit: string;
	badge?: string;
	badgeClassName?: string;
	features: AutoInsuranceFeature[];
};

export const autoInsuranceRates: AutoInsuranceRate[] = [
	{
		id: 'allianz-premium',
		label: 'Allianz Premium',
		price: '4.25%',
		priceUnit: '/ per annum',
		badge: 'Recommended',
		badgeClassName: 'bg-gray-700 text-white',
		features: [
			{ primary: 'Unlimited 3rd party bodily injury' },
			{
				primary: 'Third party property damage',
				secondary: 'Maximum: N1,000,000',
			},
			{ primary: 'Fire damage up to the value insured' },
			{ primary: 'Theft to the amount insured' },
			{ primary: 'Free towing' },
			{ primary: 'No claim bonus - 15% after 24 months' },
			{ primary: '15% discount for female car owners and male 45 years' },
			{ primary: 'Nil excess buy back' },
			{ primary: 'Personal accident benefit', secondary: 'Maximum: N250,000' },
			{
				primary: 'Personal accident benefit',
				secondary: 'Maximum: N100,000',
				inline: true,
			},
			{ primary: 'Up to 6 instalment plan' },
		],
	},
	{
		id: 'allianz-classic',
		label: 'Allianz Classic',
		price: '3.50%',
		priceUnit: '/ per annum',
		features: [
			{ primary: 'Unlimited 3rd party bodily injury' },
			{
				primary: 'Third party property damage',
				secondary: 'Maximum: N750,000',
			},
			{ primary: 'Fire damage up to the value insured' },
			{ primary: 'Theft to the amount insured' },
			{ primary: 'Free towing' },
			{ primary: 'No claim bonus - 10% after 24 months' },
			{ primary: 'Personal accident benefit', secondary: 'Maximum: N150,000' },
			{ primary: 'Up to 3 instalment plan' },
		],
	},
	{
		id: 'allianz-basic',
		label: 'Allianz Basic',
		price: '2.50%',
		priceUnit: '/ per annum',
		features: [
			{ primary: 'Unlimited 3rd party bodily injury' },
			{
				primary: 'Third party property damage',
				secondary: 'Maximum: N500,000',
			},
			{ primary: 'Fire damage up to the value insured' },
			{ primary: 'Theft to the amount insured' },
			{ primary: 'Personal accident benefit', secondary: 'Maximum: N50,000' },
		],
	},
	{
		id: 'third-party-private',
		label: 'Third party Insurance',
		price: 'N5,000',
		priceUnit: '/ per annum',
		badge: 'Private Vehicle',
		badgeClassName: 'bg-[#D1FADF] text-[#00834A]',
		features: [
			{ primary: 'Unlimited 3rd party bodily injury' },
			{
				primary: 'Third party property damage',
				secondary: 'Maximum: N1,000,000',
			},
			{ primary: 'Free towing' },
		],
	},
	{
		id: 'third-party-commercial',
		label: 'Third party Insurance',
		price: 'N7,500',
		priceUnit: '/ per annum',
		badge: 'Commercial Vehicle',
		badgeClassName: 'bg-[#D1FADF] text-[#00834A]',
		features: [
			{ primary: 'Unlimited 3rd party bodily injury' },
			{
				primary: 'Third party property damage',
				secondary: 'Maximum: N1,500,000',
			},
			{ primary: 'Free towing' },
			{ primary: 'Covers goods in transit' },
		],
	},
];

export const healthInsurancePlans: HealthInsurancePlan[] = [
	{
		id: 'hygeia',
		name: 'HYGEIA Micro Health',
		logo: hygiaHealthLogo,
		price: 'N1,500',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
	{
		id: 'axa-mansard-health',
		name: 'AXA Mansard Easy Flex',
		logo: axaLogo,
		price: 'N1,000',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
	{
		id: 'my-cover-genius',
		name: 'My Cover Genius Flexi Care',
		logo: mycoverLogo,
		price: 'N1,600',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
];

export const healthInsuranceRates: AutoInsuranceRate[] = [
	{
		id: 'micro-health',
		label: 'Micro Health',
		price: 'N1,000',
		priceUnit: '/ per month',
		badge: 'Recommended',
		badgeClassName: 'bg-gray-500 text-white',
		features: [
			{
				primary:
					"LABORATORY & DIAGNOSTIC SERVICES (based on the clinician's judgement)",
				items: [
					'Haematology',
					'Clinic Chemistry',
					'Microbiology, Serology, Immunology',
					'Radiological Investigation (X-ray Services)',
				],
			},
			{
				primary: 'ACCIDENTS & EMERGENCIES',
				items: [
					'Resuscitative or life saving initial treatment (up to plan benefits limit)',
					'Definitive treatment subject to health cover benefit and limit.',
				],
			},
			{
				primary: 'SURGERIES',
				items: [
					'Wound dressings',
					'Incision of abscesses',
					'Drainage of abscesses',
					'Suturing of minor cuts',
					'Lacerations',
				],
			},
		],
	},
	{
		id: 'flexi-care',
		label: 'Flexi Care',
		price: 'N2,500',
		priceUnit: '/ per month',
		features: [
			{ primary: 'Outpatient consultations and treatment' },
			{ primary: 'Laboratory and diagnostic services' },
			{ primary: 'Emergency care at partner hospitals' },
			{ primary: 'Prescribed medication within plan limits' },
		],
	},
	{
		id: 'easy-care',
		label: 'Easy Care',
		price: 'N20,000',
		priceUnit: '/ per annum',
		features: [
			{ primary: 'Outpatient consultations and treatment' },
			{ primary: 'Specialist consultations' },
			{ primary: 'Emergency care' },
			{ primary: 'Prescribed medication within plan limits' },
			{ primary: 'Access to partner hospitals' },
		],
	},
];
