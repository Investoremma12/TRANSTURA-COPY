import leadwayLogo from '../assets/logos/leadway.svg';
import allianzLogo from '../assets/logos/allianz-logo.svg';
import aiicoLogo from '../assets/logos/aiico.svg';
import axaLogo from '../assets/logos/axa-logo.svg';
import mycoverLogo from '../assets/logos/mycover.svg';
import suvImage from '../assets/images/suv.svg';
import saloonMaxiImage from '../assets/images/saloon-maxi.svg';
import saloonMidiImage from '../assets/images/saloon-midi.svg';
import busImage from '../assets/images/bus.svg';
import documentsLogo from '../assets/icons/documents-logo.svg';

export { suvImage };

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
	'Documents Renewals',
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
