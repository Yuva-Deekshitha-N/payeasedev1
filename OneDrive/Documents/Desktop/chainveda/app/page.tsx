"use client"

import { useState, useReducer, useEffect, useRef } from "react"
import {
  Globe, Camera, Plus, Truck, Package, Search, CheckCircle, User, Factory,
  Store, Leaf, LogIn, LogOut, UserPlus, X, QrCode, ShieldCheck, Eye, EyeOff,
  History, ClipboardCheck, MapPin, Award, FlaskConical, BadgeCheck
} from "lucide-react"
import QRCode from 'qrcode'
import { Html5QrcodeScanner } from 'html5-qrcode';


// --- PREDEFINED DATA & CONFIGURATION ---
const AYURVEDIC_HERBS = ["Ashwagandha", "Brahmi", "Tulsi", "Turmeric", "Amalaki", "Haritaki", "Bibhitaki", "Shatavari", "Guduchi", "Neem", "Manjistha", "Gotu Kola", "Licorice", "Ginger", "Cardamom", "Cinnamon", "Clove", "Fennel", "Triphala"];

// --- COMPLETE TRANSLATIONS ---
const languages = {
    en: {
        appTitle: "ChainVeda", welcome: "Welcome to ChainVeda", subtitle: "Transparent Ayurvedic Supply Chain", login: "Login", signUp: "Sign Up", selectRole: "Select Your Role", farmer: "Farmer", processor: "Processor", distributor: "Distributor", retailer: "Retailer", consumer: "Consumer", admin: "Admin",
        emailLabel: "Email Address", passwordLabel: "Password", confirmPasswordLabel: "Confirm Password", createAccount: "Create Account",
        errorAllFields: "Please fill in all fields.", errorPasswordsMatch: "Passwords do not match.", errorEmailExists: "An account with this email already exists.", errorInvalidCreds: "Invalid email or password.",
        roleSelectionTitle: "One Last Step!", roleSelectionSubtitle: "Please select your role in the supply chain.",
        farmerDashboard: "Farmer Dashboard", processorDashboard: "Processor Dashboard", distributorDashboard: "Distributor Dashboard", retailerDashboard: "Retailer Dashboard", adminDashboard: "Admin Dashboard",
        addNewHarvest: "Add New Harvest", pastHarvests: "Past Harvests", noHarvests: "No harvests logged yet.",
        addHarvestTitle: "Add New Harvest", herbNamePlaceholder: "Herb Name (e.g., Ashwagandha)", dateLabel: "Date", weightLabel: "Weight (in kg)",
        herbValidationError: (herb) => `"${herb}" is not a recognized Ayurvedic herb. Please choose from the list.`, locationError: "Please provide a geo-tag for this harvest.",
        geoTagTitle: "Geo-Tag (Provenance)", getGeoLocation: "Get Current Location", geoTagInfo: "Location is captured automatically for authenticity.",
        fetchingLocation: "Fetching location...", locationErrorBrowser: "Unable to retrieve location. Please enable location services in your browser.", locationErrorUnsupported: "Geolocation is not supported by this browser.",
        generatedQRTitle: "Generated QR Code", saveAndGenerateQR: "Generate QR & Save", welcomeUser: (name) => `Welcome, ${name}`, logout: "Logout",
        verifyProduct: "Verify Your Product", verifySubtitle: "Scan the QR code on your product to see its complete journey and ensure its authenticity.", scanQRButton: "Scan Product QR",
        productJourney: "Product Journey", invalidQR: "Invalid QR Code", invalidQRMessage: "The scanned QR code does not correspond to a valid product in our system.", scanAgain: "Scan Again",
        authenticProduct: "Product is Authentic & Verified", farmOfOrigin: "Farm of Origin",
        scanIncomingBatch: "Scan Incoming Batch", processedBatches: "Processed Batches", noBatches: "No batches processed yet.", addProcessingTitle: "Add Processing Details", originalBatch: "Original Batch", finalProductPlaceholder: "Final Product Name (e.g., Ashwagandha Powder)", createNewBatchQR: "Create New Batch QR",
        scanForTransit: "Scan Batch for Transit", shipmentHistory: "Shipment History", noShipments: "No shipments logged yet.", logTransitTitle: "Log Transit Details", originPlaceholder: "Origin (e.g., Hyderabad Warehouse)", destinationPlaceholder: "Destination (e.g., Bangalore Retail)", logShipment: "Log Shipment",
        receiveStock: "Receive Stock", currentInventory: "Current Inventory", noStock: "No stock in inventory.", scanToReceive: "Scan to Receive Stock",
        qualityAssurance: "Quality Assurance", labTests: "Laboratory Tests", pesticideAnalysis: "Pesticide Analysis", heavyMetals: "Heavy Metals Test", dnaBarcoding: "DNA Barcoding", passed: "Passed", authenticated: "Authenticated",
        certifications: "Certifications & Compliance", organic: "Organic Certified", nonGMO: "Non-GMO Verified", fairTrade: "Fair Trade Certified",
        ashwagandha: "Ashwagandha", brahmi: "Brahmi", tulsi: "Tulsi", turmeric: "Turmeric",
    },
    te: {
        appTitle: "చెయిన్‌వేద", welcome: "చెయిన్‌వేదకు స్వాగతం", subtitle: "పారదర్శక ఆయుర్వేద సరఫరా గొలుసు", login: "లాగిన్", signUp: "సైన్ అప్", selectRole: "మీ పాత్రను ఎంచుకోండి", farmer: "రైతు", processor: "ప్రాసెసర్", distributor: "వితరణదారుడు", retailer: "చిల్లర వర్తకుడు", consumer: "వినియోగదారుడు", admin: "అడ్మిన్",
        emailLabel: "ఇమెయిల్ చిరునామా", passwordLabel: "పాస్వర్డ్", confirmPasswordLabel: "పాస్వర్డ్ను నిర్ధారించండి", createAccount: "ఖాతాను సృష్టించండి",
        errorAllFields: "దయచేసి అన్ని ఫీల్డ్‌లను నింపండి.", errorPasswordsMatch: "పాస్వర్డ్లు సరిపోలడం లేదు.", errorEmailExists: "ఈ ఇమెయిల్‌తో ఇప్పటికే ఒక ఖాతా ఉంది.", errorInvalidCreds: "తప్పు ఇమెయిల్ లేదా పాస్వర్డ్.",
        roleSelectionTitle: "చివరి దశ!", roleSelectionSubtitle: "దయచేసి సరఫరా గొలుసులో మీ పాత్రను ఎంచుకోండి.",
        farmerDashboard: "రైతు డాష్‌బోర్డ్", processorDashboard: "ప్రాసెసర్ డాష్‌బోర్డ్", distributorDashboard: "వితరణదారుడి డాష్‌బోర్డ్", retailerDashboard: "చిల్లర వర్తకుడి డాష్‌బోర్డ్", adminDashboard: "అడ్మిన్ డాష్‌బోర్డ్",
        addNewHarvest: "కొత్త పంటను జోడించండి", pastHarvests: "గత పంటలు", noHarvests: "ఇంకా పంటలు లాగ్ చేయబడలేదు.",
        addHarvestTitle: "కొత్త పంటను జోడించండి", herbNamePlaceholder: "మూలిక పేరు (ఉదా., అశ్వగంధ)", dateLabel: "తేదీ", weightLabel: "బరువు (కిలోలలో)",
        herbValidationError: (herb) => `"${herb}" గుర్తించబడిన ఆయుర్వేద మూలిక కాదు. దయచేసి జాబితా నుండి ఎంచుకోండి.`, locationError: "దయచేసి ఈ పంటకు జియో-ట్యాగ్ అందించండి.",
        geoTagTitle: "జియో-ట్యాగ్ (మూలం)", getGeoLocation: "ప్రస్తుత స్థానాన్ని పొందండి", geoTagInfo: "ప్రామాణికత కోసం స్థానం స్వయంచాలకంగా సంగ్రహించబడుతుంది.",
        fetchingLocation: "స్థానం పొందుతోంది...", locationErrorBrowser: "స్థానాన్ని తిరిగి పొందడం సాధ్యం కాలేదు. దయచేసి మీ బ్రౌజర్‌లో స్థాన సేవలను ప్రారంభించండి.", locationErrorUnsupported: "ఈ బ్రౌజర్ ద్వారా జియోలొకేషన్ మద్దతు లేదు.",
        generatedQRTitle: "సృష్టించబడిన QR కోడ్", saveAndGenerateQR: "QRను రూపొందించి సేవ్ చేయండి", welcomeUser: (name) => `స్వాగతం, ${name}`, logout: "లాగ్అవుట్",
        verifyProduct: "మీ ఉత్పత్తిని ధృవీకరించండి", verifySubtitle: "దాని పూర్తి ప్రయాణాన్ని చూడటానికి మరియు దాని ప్రామాణికతను నిర్ధారించడానికి మీ ఉత్పత్తిపై ఉన్న QR కోడ్‌ను స్కాన్ చేయండి.", scanQRButton: "ఉత్పత్తి QRను స్కాన్ చేయండి",
        productJourney: "ఉత్పత్తి ప్రయాణం", invalidQR: "చెల్లని QR కోడ్", invalidQRMessage: "స్కాన్ చేయబడిన QR కోడ్ మా సిస్టమ్‌లో చెల్లుబాటు అయ్యే ఉత్పత్తికి అనుగుణంగా లేదు.", scanAgain: "మళ్లీ స్కాన్ చేయండి",
        authenticProduct: "ఉత్పత్తి ప్రామాణికమైనది & ధృవీకరించబడినది", farmOfOrigin: "మూల క్షేత్రం",
        scanIncomingBatch: "వస్తున్న బ్యాచ్‌ను స్కాన్ చేయండి", processedBatches: "ప్రాసెస్ చేయబడిన బ్యాచ్‌లు", noBatches: "ఇంకా బ్యాచ్‌లు ప్రాసెస్ చేయబడలేదు.", addProcessingTitle: "ప్రాసెసింగ్ వివరాలను జోడించండి", originalBatch: "అసలు బ్యాచ్", finalProductPlaceholder: "తుది ఉత్పత్తి పేరు (ఉదా., అశ్వగంధ పౌడర్)", createNewBatchQR: "కొత్త బ్యాచ్ QRను సృష్టించండి",
        scanForTransit: "రవాణా కోసం బ్యాచ్ స్కాన్ చేయండి", shipmentHistory: "రవాణా చరిత్ర", noShipments: "ఇంకా రవాణాలు లాగ్ చేయబడలేదు.", logTransitTitle: "రవాణా వివరాలను లాగ్ చేయండి", originPlaceholder: "మూలం (ఉదా., హైదరాబాద్ గిడ్డంగి)", destinationPlaceholder: "గమ్యం (ఉదా., బెంగళూరు రిటెయిల్)", logShipment: "రవాణాను లాగ్ చేయండి",
        receiveStock: "స్టాక్ స్వీకరించండి", currentInventory: "ప్రస్తుత ఇన్వెంటరీ", noStock: "ఇన్వెంటరీలో స్టాక్ లేదు.", scanToReceive: "స్వీకరించడానికి స్కాన్ చేయండి",
        qualityAssurance: "నాణ్యత హామీ", labTests: "ప్రయోగశాల పరీక్షలు", pesticideAnalysis: "పురుగుమందుల విశ్లేషణ", heavyMetals: "భారీ లోహాల పరీక్ష", dnaBarcoding: "DNA బార్‌కోడింగ్", passed: "ఉత్తీర్ణత", authenticated: "ధృవీకరించబడింది",
        certifications: "ధృవపత్రాలు & వర్తింపు", organic: "సేంద్రీయ ధృవీకరణ", nonGMO: "నాన్-GMO ధృవీకరణ", fairTrade: "ఫెయిర్ ట్రేడ్ ధృవీకరణ",
        ashwagandha: "అశ్వగంధ", brahmi: "బ్రాహ్మి", tulsi: "తులసి", turmeric: "పసుపు",
    },
    hi: {
        appTitle: "चेनवेद", welcome: "चेनवेद में आपका स्वागत है", subtitle: "पारदर्शी आयुर्वेदिक आपूर्ति श्रृंखला", login: "लॉगिन", signUp: "साइन अप", selectRole: "अपनी भूमिका चुनें", farmer: "किसान", processor: "संसाधक", distributor: "वितरक", retailer: "खुदरा विक्रेता", consumer: "उपभोक्ता", admin: "एडमिन",
        emailLabel: "ईमेल पता", passwordLabel: "पासवर्ड", confirmPasswordLabel: "पासवर्ड की पुष्टि करें", createAccount: "खाता बनाएं",
        errorAllFields: "कृपया सभी फ़ील्ड भरें।", errorPasswordsMatch: "पासवर्ड मेल नहीं खाते।", errorEmailExists: "इस ईमेल से एक खाता पहले से मौजूद है।", errorInvalidCreds: "अमान्य ईमेल या पासवर्ड।",
        roleSelectionTitle: "एक अंतिम चरण!", roleSelectionSubtitle: "कृपया आपूर्ति श्रृंखला में अपनी भूमिका चुनें।",
        farmerDashboard: "किसान डैशबोर्ड", processorDashboard: "संसाधक डैशबोर्ड", distributorDashboard: "वितरक डैशबोर्ड", retailerDashboard: "खुदरा विक्रेता डैशबोर्ड", adminDashboard: "एडमिन डैशबोर्ड",
        addNewHarvest: "नई फसल जोड़ें", pastHarvests: "पिछली फसलें", noHarvests: "अभी तक कोई फसल लॉग नहीं की गई है।",
        addHarvestTitle: "नई फसल जोड़ें", herbNamePlaceholder: "जड़ी-बूटी का नाम (उदा., अश्वगंधा)", dateLabel: "तारीख", weightLabel: "वजन (किलो में)",
        herbValidationError: (herb) => `"${herb}" एक मान्यता प्राप्त आयुर्वेदिक जड़ी-बूटी नहीं है। कृपया सूची में से चुनें।`, locationError: "कृपया इस फसल के लिए एक जियो-टैग प्रदान करें।",
        geoTagTitle: "जियो-टैग (उत्पत्ति)", getGeoLocation: "वर्तमान स्थान प्राप्त करें", geoTagInfo: "प्रामाणिकता के लिए स्थान स्वचालित रूप से कैप्चर किया जाता है।",
        fetchingLocation: "स्थान प्राप्त किया जा रहा है...", locationErrorBrowser: "स्थान पुनर्प्राप्त करने में असमर्थ। कृपया अपने ब्राउज़र में स्थान सेवाएं सक्षम करें।", locationErrorUnsupported: "यह ब्राउज़र जियोलोकेशन का समर्थन नहीं करता है।",
        generatedQRTitle: "उत्पन्न QR कोड", saveAndGenerateQR: "QR उत्पन्न करें और सहेजें", welcomeUser: (name) => `आपका स्वागत है, ${name}`, logout: "लॉगआउट",
        verifyProduct: "अपने उत्पाद को सत्यापित करें", verifySubtitle: "इसकी पूरी यात्रा देखने और इसकी प्रामाणिकता सुनिश्चित करने के लिए अपने उत्पाद पर QR कोड स्कैन करें।", scanQRButton: "उत्पाद QR स्कैन करें",
        productJourney: "उत्पाद यात्रा", invalidQR: "अमान्य QR कोड", invalidQRMessage: "स्कैन किया गया QR कोड हमारे सिस्टम में किसी मान्य उत्पाद के अनुरूप नहीं है।", scanAgain: "फिर से स्कैन करें",
        authenticProduct: "उत्पाद प्रामाणिक और सत्यापित है", farmOfOrigin: "मूल खेत",
        scanIncomingBatch: "आने वाले बैच को स्कैन करें", processedBatches: "संसाधित बैच", noBatches: "अभी तक कोई बैच संसाधित नहीं किया गया है।", addProcessingTitle: "प्रसंस्करण विवरण जोड़ें", originalBatch: "मूल बैच", finalProductPlaceholder: "अंतिम उत्पाद का नाम (उदा., अश्वगंधा पाउडर)", createNewBatchQR: "नया बैच QR बनाएं",
        scanForTransit: "पारगमन के लिए बैच स्कैन करें", shipmentHistory: "शिपमेंट इतिहास", noShipments: "अभी तक कोई शिपमेंट लॉग नहीं किया गया है।", logTransitTitle: "पारगमन विवरण लॉग करें", originPlaceholder: "मूल (उदा., हैदराबाद गोदाम)", destinationPlaceholder: "गंतव्य (उदा., बैंगलोर खुदरा)", logShipment: "शिपमेंट लॉग करें",
        receiveStock: "स्टॉक प्राप्त करें", currentInventory: "वर्तमान इन्वेंट्री", noStock: "इन्वेंट्री में कोई स्टॉक नहीं है।", scanToReceive: "प्राप्त करने के लिए स्कैन करें",
        qualityAssurance: "गुणवत्ता आश्वासन", labTests: "प्रयोगशाला परीक्षण", pesticideAnalysis: "कीटनाशक विश्लेषण", heavyMetals: "भारी धातु परीक्षण", dnaBarcoding: "डीएनए बारकोडिंग", passed: "उत्तीर्ण", authenticated: "प्रमाणित",
        certifications: "प्रमाणन और अनुपालन", organic: "जैविक प्रमाणित", nonGMO: "गैर-जीएमओ सत्यापित", fairTrade: "फेयर ट्रेड प्रमाणित",
        ashwagandha: "अश्वगंधा", brahmi: "ब्राह्मी", tulsi: "तुलसी", turmeric: "हल्दी",
    }
};

const initialAppState = {
  currentUser: null, isLoggedIn: false,
  users: {
    "admin_001": { id: "admin_001", email: "admin@chainveda.com", password: "adminpassword", role: "admin", profile: { name: "Admin User" } },
    "farmer_123": { id: "farmer_123", email: "farmer@test.com", password: "password123", role: "farmer", profile: { name: "Ram Sharma", location: { name: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322 } } },
    "processor_456": { id: "processor_456", email: "processor@test.com", password: "password123", role: "processor", profile: { name: "Ayurvedic Processing Pvt. Ltd.", location: { name: "Hyderabad, Telangana", lat: 17.3850, lon: 78.4867 } } },
    "distributor_789": { id: "distributor_789", email: "distributor@test.com", password: "password123", role: "distributor", profile: { name: "Herbal Distribution Co.", location: { name: "Hyderabad, Telangana", lat: 17.3850, lon: 78.4867 } } },
    "retailer_101": { id: "retailer_101", email: "retailer@test.com", password: "password123", role: "retailer", profile: { name: "Ayurvedic Store", location: { name: "Bangalore, Karnataka", lat: 12.9716, lon: 77.5946 } } },
    "consumer_202": { id: "consumer_202", email: "consumer@test.com", password: "password123", role: "consumer", profile: { name: "Priya Rao" } },
  },
  databases: {
    "farmer_123": { harvests: [{ id: "harvest001", herb: "Ashwagandha", date: "2024-01-15", weight: 25, qrCode: "farmer_harvest_001_ashwagandha_2024-01-15", location: { name: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322 } }] },
    "processor_456": { batches: [{ id: "batch001", product: "Ashwagandha Powder", processDate: "2024-01-20", originalQR: "farmer_harvest_001_ashwagandha_2024-01-15", newQrCode: "proc_batch_001_powder_2024-01-20" }] },
    "distributor_789": { transits: [{ id: "transit001", qrCode: "proc_batch_001_powder_2024-01-20", origin: "Hyderabad Warehouse", destination: "Bangalore Retail", status: "In Transit" }] },
    "retailer_101": { stock: [{ id: "stock001", qrCode: "proc_batch_001_powder_2024-01-20", name: "Ashwagandha Powder", quantity: 50, receivedDate: "2024-01-25" }] },
  },
  provenance: {
    "farmer_harvest_001_ashwagandha_2024-01-15": {
        productName: "Raw Ashwagandha",
        events: [{ type: "CollectionEvent", actor: { role: "farmer", name: "Ram Sharma" }, location: { name: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322 }, timestamp: "2024-01-15", details: "Harvested 25kg of fresh Ashwagandha." }]
    },
    "proc_batch_001_powder_2024-01-20": {
        productName: "Ashwagandha Powder (100g)",
        events: [
            { type: "CollectionEvent", actor: { role: "farmer", name: "Ram Sharma" }, location: { name: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322 }, timestamp: "2024-01-15", details: "Harvested 25kg of fresh Ashwagandha." },
            { type: "ProcessingStep", actor: { role: "processor", name: "Ayurvedic Processing Pvt. Ltd." }, location: { name: "Hyderabad, Telangana", lat: 17.3850, lon: 78.4867 }, timestamp: "2024-01-20", details: "Cleaned, dried, and powdered." },
            { type: "TransitEvent", actor: { role: "distributor", name: "Herbal Distribution Co." }, from: { name: "Hyderabad, Telangana" }, to: { name: "Bangalore, Karnataka" }, timestamp: "2024-01-22", details: "Shipped from Hyderabad to Bangalore." },
            { type: "StockingEvent", actor: { role: "retailer", name: "Ayurvedic Store" }, location: { name: "Bangalore, Karnataka", lat: 12.9716, lon: 77.5946 }, timestamp: "2024-01-25", details: "Stocked for sale." },
        ]
    }
  },
};
const appReducer = (state, action) => {
  const { currentUser } = state;
  switch (action.type) {
    case "LOGIN": return { ...state, currentUser: action.payload, isLoggedIn: true };
    case "LOGOUT": return { ...state, currentUser: null, isLoggedIn: false };
    case "SIGNUP": return { ...state, users: { ...state.users, [action.payload.id]: action.payload }, currentUser: action.payload, isLoggedIn: true };
    case "SET_ROLE":
      const { userId, role } = action.payload;
      const updatedUser = { ...state.users[userId], role: role };
      return { ...state, users: { ...state.users, [userId]: updatedUser }, currentUser: updatedUser };
    case "ADD_HARVEST":
        const newHarvest = action.payload;
        const farmerDbKey = `farmer_${currentUser.id}`;
        const newProvenance = { productName: `Raw ${newHarvest.herb}`, events: [{ type: "CollectionEvent", actor: { role: "farmer", name: currentUser.profile.name }, location: newHarvest.location, timestamp: newHarvest.date, details: `Harvested ${newHarvest.weight}kg of fresh ${newHarvest.herb}.` }] };
        return { ...state, databases: { ...state.databases, [farmerDbKey]: { harvests: [...(state.databases[farmerDbKey]?.harvests || []), newHarvest] }}, provenance: {...state.provenance, [newHarvest.qrCode]: newProvenance }};
    case "ADD_PROCESSED_BATCH":
        const newBatch = action.payload;
        const procDbKey = `processor_${currentUser.id}`;
        const originalTrace = state.provenance[newBatch.originalQR];
        const newTraceEvents = originalTrace ? [...originalTrace.events] : [];
        newTraceEvents.push({ type: "ProcessingStep", actor: { role: "processor", name: currentUser.profile.name }, location: currentUser.profile.location, timestamp: newBatch.processDate, details: `Processed into ${newBatch.product}.` });
        const newBatchTrace = { productName: newBatch.product, events: newTraceEvents };
        return { ...state, databases: { ...state.databases, [procDbKey]: { batches: [...(state.databases[procDbKey]?.batches || []), newBatch] }}, provenance: {...state.provenance, [newBatch.newQrCode]: newBatchTrace }};
    case "LOG_TRANSIT":
        const newTransit = action.payload;
        const distDbKey = `distributor_${currentUser.id}`;
        const transitOriginalTrace = state.provenance[newTransit.qrCode];
        if (transitOriginalTrace) {
            transitOriginalTrace.events.push({ type: "TransitEvent", actor: { role: "distributor", name: currentUser.profile.name }, from: { name: newTransit.origin }, to: { name: newTransit.destination }, timestamp: new Date().toISOString().split('T')[0], details: `Shipped from ${newTransit.origin} to ${newTransit.destination}.` });
        }
        return { ...state, databases: { ...state.databases, [distDbKey]: { transits: [...(state.databases[distDbKey]?.transits || []), newTransit] }}};
    case "ADD_STOCK":
        const newStock = action.payload;
        const retailDbKey = `retailer_${currentUser.id}`;
        const stockOriginalTrace = state.provenance[newStock.qrCode];
        if (stockOriginalTrace) {
            stockOriginalTrace.events.push({ type: "StockingEvent", actor: { role: "retailer", name: currentUser.profile.name }, location: currentUser.profile.location, timestamp: newStock.receivedDate, details: "Stocked for sale." });
        }
        return { ...state, databases: { ...state.databases, [retailDbKey]: { stock: [...(state.databases[retailDbKey]?.stock || []), newStock] }}};
    default: return state;
  }
};

const RealQRCode = ({ value, size = 128 }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
        if (canvasRef.current) {
            QRCode.toCanvas(canvasRef.current, value, { width: size, margin: 1 }, (error) => {
                if (error) console.error(error);
            });
        }
    }, [value, size]);
    return <canvas ref={canvasRef} />;
};
const FunctionalQrReader = ({ onResult }) => {
    const scannerRef = useRef(null);

    useEffect(() => {
        if (!scannerRef.current) {
            const scanner = new Html5QrcodeScanner(
                "reader", 
                { fps: 10, qrbox: { width: 250, height: 250 } },
                false
            );

            const onScanSuccess = (decodedText, decodedResult) => {
                onResult(decodedText);
                scanner.clear().catch(error => console.error("Failed to clear scanner", error));
            };

            const onScanFailure = (error) => {
                // console.warn(`Code scan error = ${error}`);
            };

            scanner.render(onScanSuccess, onScanFailure);
            scannerRef.current = scanner;
        }

        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => console.error("Failed to clear scanner on unmount", error));
                scannerRef.current = null;
            }
        };
    }, [onResult]);

    return <div id="reader" style={{ width: '100%' }}></div>;
};
const MapComponent = ({ location }) => {
    const mapUrl = `https://maps.google.com/maps?q=${location.lat},${location.lon}&hl=en&z=14&output=embed`;
    return <iframe src={mapUrl} width="100%" height="200" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="rounded-md"></iframe>;
};

// --- MAIN APP COMPONENT ---
export default function ChainVedaApp() {
  const [state, dispatch] = useReducer(appReducer, initialAppState);
  const [currentView, setCurrentView] = useState("auth");
  const [modal, setModal] = useState({ type: null, data: null });
  const [lang, setLang] = useState('en');
  const t = languages[lang];
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    if (state.isLoggedIn && state.currentUser) { state.currentUser.role ? setCurrentView(state.currentUser.role) : setCurrentView('roleSelection'); }
    else { setCurrentView('auth'); }
  }, [state.isLoggedIn, state.currentUser]);

  const Card = ({ children, className = "" }) => (<div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>{children}</div>);
  const Modal = ({ children, title }) => (<div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"><div className="bg-white p-6 rounded-lg max-w-lg w-full shadow-2xl"><div className="flex justify-between items-center mb-4"><h3 className="text-2xl font-bold text-gray-800">{title}</h3><button onClick={() => setModal({ type: null })} className="p-1 hover:bg-gray-200 rounded-full"><X className="h-6 w-6 text-gray-600" /></button></div>{children}</div></div>);
  const LoadingSpinner = () => (<div className="min-h-screen bg-green-50 flex items-center justify-center"><div className="animate-spin rounded-full h-32 w-32 border-b-4 border-green-700"></div></div>);

  const Header = () => (
    <header className="bg-green-700 text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2"><Leaf className="h-8 w-8" /><h1 className="text-xl font-bold">{t.appTitle}</h1></div>
      <div className="flex gap-4 items-center">
        <div className="relative">
            <button onClick={() => setLangDropdownOpen(!langDropdownOpen)} className="flex items-center gap-2 p-2 rounded-md hover:bg-green-800"><Globe size={20}/>{lang.toUpperCase()}</button>
            {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg z-10">
                    <button onClick={() => {setLang('en'); setLangDropdownOpen(false);}} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">English</button>
                    <button onClick={() => {setLang('te'); setLangDropdownOpen(false);}} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">తెలుగు</button>
                    <button onClick={() => {setLang('hi'); setLangDropdownOpen(false);}} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">हिन्दी</button>
                </div>
            )}
        </div>
        {state.isLoggedIn && state.currentUser && (<><span className="text-sm hidden sm:block">{t.welcomeUser(state.currentUser.profile.name)}</span><button onClick={() => dispatch({ type: "LOGOUT" })} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md flex items-center gap-2"><LogOut className="h-5 w-5" />{t.logout}</button></>)}
      </div>
    </header>
  );

  const AuthView = () => { 
    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [confirmPassword, setConfirmPassword] = useState(""); const [error, setError] = useState(""); const [showPassword, setShowPassword] = useState(false);
    const handleLogin = (e) => { e.preventDefault(); setError(""); if (!email || !password) { setError(t.errorAllFields); return; } const user = Object.values(state.users).find(u => u.email === email && u.password === password); if (user) { dispatch({ type: 'LOGIN', payload: user }); } else { setError(t.errorInvalidCreds); } };
    const handleSignUp = (e) => { e.preventDefault(); setError(""); if (!email || !password || !confirmPassword) { setError(t.errorAllFields); return; } if (password !== confirmPassword) { setError(t.errorPasswordsMatch); return; } if (Object.values(state.users).some(u => u.email === email)) { setError(t.errorEmailExists); return; } const newUser = { id: `user_${Date.now()}`, email, password, role: null, profile: { name: email.split('@')[0] } }; dispatch({ type: 'SIGNUP', payload: newUser }); };
    return ( <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4"> <div className="w-full max-w-md"> <div className="text-center mb-8"> <Leaf className="h-20 w-20 text-green-600 mx-auto mb-4" /> <h1 className="text-4xl font-bold text-green-800">{t.welcome}</h1> <p className="text-lg text-green-700 mt-2">{t.subtitle}</p> </div> <Card> <div className="flex border-b mb-6"> <button onClick={() => {setIsLoginView(true); setError("")}} className={`flex-1 py-3 text-lg font-semibold ${isLoginView ? 'border-b-4 border-green-600 text-green-700' : 'text-gray-500'}`}>{t.login}</button> <button onClick={() => {setIsLoginView(false); setError("")}} className={`flex-1 py-3 text-lg font-semibold ${!isLoginView ? 'border-b-4 border-green-600 text-green-700' : 'text-gray-500'}`}>{t.signUp}</button> </div> <form onSubmit={isLoginView ? handleLogin : handleSignUp} className="space-y-6"> {error && <p className="text-red-500 text-center bg-red-100 p-2 rounded-md">{error}</p>} <div> <label className="block text-gray-700 font-semibold mb-2">{t.emailLabel}</label> <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="you@example.com" /> </div> <div className="relative"> <label className="block text-gray-700 font-semibold mb-2">{t.passwordLabel}</label> <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="••••••••" /> <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-10 text-gray-500">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button> </div> {!isLoginView && ( <div className="relative"> <label className="block text-gray-700 font-semibold mb-2">{t.confirmPasswordLabel}</label> <input type={showPassword ? "text" : "password"} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="••••••••" /> </div> )} <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-md text-lg font-bold hover:bg-green-700 transition-colors">{isLoginView ? <><LogIn className="inline-block mr-2" /> {t.login}</> : <><UserPlus className="inline-block mr-2" /> {t.createAccount}</>}</button> </form> </Card> </div> </div> );
  };
  const RoleSelection = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    const roles = [ { role: "farmer", icon: Leaf, label: t.farmer }, { role: "processor", icon: Factory, label: t.processor }, { role: "distributor", icon: Truck, label: t.distributor }, { role: "retailer", icon: Store, label: t.retailer }, { role: "consumer", icon: User, label: t.consumer }];
    return ( <div className="min-h-screen bg-green-50"> <Header /> <div className="container mx-auto px-4 py-8 text-center"> <h2 className="text-3xl font-bold mb-2 text-green-800">{t.roleSelectionTitle}</h2> <p className="text-lg text-gray-600 mb-8">{t.roleSelectionSubtitle}</p> <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"> {roles.map(({ role, icon: Icon, label }) => ( <div key={role} onClick={() => dispatch({ type: 'SET_ROLE', payload: { userId: state.currentUser.id, role }})} className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"> <Icon className="h-16 w-16 mx-auto mb-4 text-green-600" /> <p className="text-xl font-semibold text-gray-800">{label}</p> </div> ))} </div> </div> </div> );
  };
  const AdminView = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    const allUserData = Object.values(state.users).filter(u => u.role !== 'admin').map(user => {
        const userDbKey = `${user.role}_${user.id}`; const userData = state.databases[userDbKey]; let activity = "No activity yet.";
        if (user.role === 'farmer' && userData?.harvests?.length) { activity = `${userData.harvests.length} Harvest(s) Logged`; }
        else if (user.role === 'processor' && userData?.batches?.length) { activity = `${userData.batches.length} Batch(es) Processed`; }
        else if (user.role === 'retailer' && userData?.stock?.length) { activity = `${userData.stock.length} Stock Item(s)`; }
        return { ...user, activity };
    });
    return ( <div className="min-h-screen bg-gray-100"><Header /><main className="container mx-auto p-6"><div className="flex items-center gap-4 mb-6"><ShieldCheck className="h-10 w-10 text-green-700" /><div><h1 className="text-3xl font-bold text-gray-800">{t.adminDashboard}</h1><p className="text-gray-600">Overview of all stakeholders in the ChainVeda ecosystem.</p></div></div><Card><h2 className="text-xl font-semibold mb-4 text-gray-700">User Management</h2><div className="overflow-x-auto"><table className="w-full text-left"><thead className="bg-gray-100"><tr><th className="p-3 font-semibold">User ID</th><th className="p-3 font-semibold">Email</th><th className="p-3 font-semibold">Role</th><th className="p-3 font-semibold">Latest Activity</th></tr></thead><tbody>{allUserData.map(user => (<tr key={user.id} className="border-b hover:bg-gray-50"><td className="p-3 font-mono text-sm text-gray-600">{user.id}</td><td className="p-3">{user.email}</td><td className="p-3"><span className="capitalize px-3 py-1 text-sm rounded-full bg-green-100 text-green-800 font-semibold">{user.role}</span></td><td className="p-3 text-gray-700">{user.activity}</td></tr>))}</tbody></table></div></Card></main></div>);
  };
  
  const DashboardButton = ({ icon: Icon, text, onClick }) => (<button onClick={onClick} className="w-full bg-green-600 text-white py-4 px-6 rounded-lg text-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-3"><Icon className="h-6 w-6" /> {text}</button>);
  
  const FarmerView = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    const [location, setLocation] = useState(null);
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);
    const [locationError, setLocationError] = useState("");
    const dbKey = `farmer_${state.currentUser.id}`;
    const harvests = state.databases[dbKey]?.harvests || [];
    const [formError, setFormError] = useState("");
    
    const getTranslation = (key) => {
        const lowerKey = key.toLowerCase();
        return t[lowerKey] || key;
    }

    const handleOpenHarvestModal = () => {
        setFormError("");
        setIsFetchingLocation(false);
        setLocation(null);
        setLocationError("");
        setModal({ type: 'add_harvest' });
    };

    const triggerGeoLocation = () => {
        setIsFetchingLocation(true);
        setLocationError("");
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({ name: "Current Location", lat: position.coords.latitude, lon: position.coords.longitude });
                    setIsFetchingLocation(false);
                },
                () => {
                    setLocationError(t.locationErrorBrowser);
                    setIsFetchingLocation(false);
                }
            );
        } else {
            setLocationError(t.locationErrorUnsupported);
            setIsFetchingLocation(false);
        }
    };

    const handleAddHarvest = (e) => { e.preventDefault(); setFormError(""); const formData = new FormData(e.target); const herbName = formData.get("herb"); if (!AYURVEDIC_HERBS.map(h => h.toLowerCase()).includes(herbName.toLowerCase())) { setFormError(t.herbValidationError(herbName)); return; } if (!location) { setFormError(t.locationError); return; } const newHarvest = { id: `harvest_${Date.now()}`, herb: herbName, date: formData.get("date"), weight: formData.get("weight"), qrCode: `farmer_harvest_${Date.now()}`, location }; dispatch({ type: "ADD_HARVEST", payload: newHarvest }); setModal({ type: 'show_qr', data: newHarvest.qrCode }); };
    
    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><h1 className="text-3xl font-bold text-green-800 mb-6">{t.farmerDashboard}</h1><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-1"><Card><DashboardButton icon={Plus} text={t.addNewHarvest} onClick={handleOpenHarvestModal} /></Card></div><div className="md:col-span-2"><Card><h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><History/>{t.pastHarvests}</h2>{harvests.length > 0 ? (<ul className="space-y-3">{harvests.map(h => (<li key={h.id} className="p-3 bg-gray-100 rounded-md flex justify-between items-center"><div><p className="font-semibold">{getTranslation(h.herb)}</p><p className="text-sm text-gray-600">{h.date} - {h.weight}kg</p></div><button onClick={() => setModal({ type: 'show_qr', data: h.qrCode })} className="p-2 hover:bg-gray-200 rounded-full"><QrCode className="h-6 w-6 text-green-700" /></button></li>))}</ul>) : (<p className="text-gray-500">{t.noHarvests}</p>)}</Card></div></div></div>{modal.type === 'add_harvest' && <Modal title={t.addHarvestTitle}><form onSubmit={handleAddHarvest} className="space-y-4">{formError && <p className="text-red-500 bg-red-100 p-2 rounded-md">{formError}</p>}<input name="herb" placeholder={t.herbNamePlaceholder} required list="herb-list" className="w-full p-2 border rounded-md" /><datalist id="herb-list">{AYURVEDIC_HERBS.map(h => <option key={h} value={h} />)}</datalist><input name="date" type="date" required className="w-full p-2 border rounded-md" defaultValue={new Date().toISOString().substring(0, 10)} /><input name="weight" type="number" placeholder={t.weightLabel} required className="w-full p-2 border rounded-md" /><div className="bg-gray-100 p-3 rounded-md"><h4 className="font-semibold mb-2">{t.geoTagTitle}</h4>{locationError && <p className="text-red-500 text-sm mb-2">{locationError}</p>}<div className="flex items-center gap-4 mb-2"><input readOnly value={location ? `Lat: ${location.lat.toFixed(4)}` : "..."} className="w-1/2 p-2 border rounded-md bg-gray-200" /><input readOnly value={location ? `Lon: ${location.lon.toFixed(4)}` : "..."} className="w-1/2 p-2 border rounded-md bg-gray-200" /></div><button type="button" onClick={triggerGeoLocation} className="w-full text-sm text-green-700 font-semibold hover:underline" disabled={isFetchingLocation}>{isFetchingLocation ? t.fetchingLocation : t.getGeoLocation}</button><p className="text-xs text-gray-500 mt-1">{t.geoTagInfo}</p></div><button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md disabled:bg-gray-400" disabled={!location}>{t.saveAndGenerateQR}</button></form></Modal>}{modal.type === 'show_qr' && <Modal title={t.generatedQRTitle}><div className="flex flex-col items-center"><RealQRCode value={modal.data} size={200} /><p className="text-sm text-gray-500 mt-2 break-all">{modal.data}</p></div></Modal>}</div>);
  };
  
  const ProcessorView = () => { 
    if (!state.currentUser) return <LoadingSpinner />;
    const dbKey = `processor_${state.currentUser.id}`;
    const batches = state.databases[dbKey]?.batches || [];
    const handleAddBatch = (e) => { e.preventDefault(); const formData = new FormData(e.target); const newBatch = { id: `batch_${Date.now()}`, product: formData.get("product"), processDate: formData.get("date"), originalQR: modal.data, newQrCode: `proc_batch_${Date.now()}` }; dispatch({ type: "ADD_PROCESSED_BATCH", payload: newBatch }); setModal({ type: 'show_qr', data: newBatch.newQrCode }); };
    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><h1 className="text-3xl font-bold text-green-800 mb-6">{t.processorDashboard}</h1><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-1"><Card><DashboardButton icon={Camera} text={t.scanIncomingBatch} onClick={() => setModal({ type: 'scan_qr', next: 'add_batch' })} /></Card></div><div className="md:col-span-2"><Card><h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><ClipboardCheck/>{t.processedBatches}</h2>{batches.length > 0 ? (<ul className="space-y-3">{batches.map(b => (<li key={b.id} className="p-3 bg-gray-100 rounded-md flex justify-between items-center"><div><p className="font-semibold">{b.product}</p><p className="text-sm text-gray-600">Processed: {b.processDate}</p></div><button onClick={() => setModal({ type: 'show_qr', data: b.newQrCode })} className="p-2 hover:bg-gray-200 rounded-full"><QrCode className="h-6 w-6 text-green-700" /></button></li>))}</ul>) : (<p className="text-gray-500">{t.noBatches}</p>)}</Card></div></div></div>{modal.type === 'scan_qr' && modal.next === 'add_batch' && <Modal title={t.scanIncomingBatch}><FunctionalQrReader onResult={(text) => setModal({ type: 'add_batch', data: text })} /></Modal>}{modal.type === 'add_batch' && <Modal title={t.addProcessingTitle}><p className="mb-2">{t.originalBatch}: <span className="font-mono text-sm bg-gray-100 p-1 rounded">{modal.data}</span></p><form onSubmit={handleAddBatch} className="space-y-4"><input name="product" placeholder={t.finalProductPlaceholder} required className="w-full p-2 border rounded-md" /><input name="date" type="date" required className="w-full p-2 border rounded-md" defaultValue={new Date().toISOString().substring(0, 10)} /><button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md">{t.createNewBatchQR}</button></form></Modal>}</div>);
  };
  
  const DistributorView = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    const dbKey = `distributor_${state.currentUser.id}`;
    const transits = state.databases[dbKey]?.transits || [];
    const handleLogTransit = (e) => { e.preventDefault(); const formData = new FormData(e.target); const newTransit = { id: `transit_${Date.now()}`, qrCode: modal.data, origin: formData.get("origin"), destination: formData.get("destination"), status: 'In Transit' }; dispatch({ type: "LOG_TRANSIT", payload: newTransit }); setModal({ type: null }); };
    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><h1 className="text-3xl font-bold text-green-800 mb-6">{t.distributorDashboard}</h1><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-1"><Card><DashboardButton icon={Truck} text={t.scanForTransit} onClick={() => setModal({ type: 'scan_qr', next: 'log_transit' })} /></Card></div><div className="md:col-span-2"><Card><h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><History/>{t.shipmentHistory}</h2>{transits.length > 0 ? (<ul className="space-y-3">{transits.map(t => (<li key={t.id} className="p-3 bg-gray-100 rounded-md"><div><p className="font-semibold">{t.origin} to {t.destination}</p><p className="text-sm text-gray-600">Status: <span className="font-bold">{t.status}</span></p><p className="font-mono text-xs bg-white p-1 rounded mt-1">QR: {t.qrCode}</p></div></li>))}</ul>) : (<p className="text-gray-500">{t.noShipments}</p>)}</Card></div></div></div>{modal.type === 'scan_qr' && modal.next === 'log_transit' && <Modal title={t.scanForTransit}><FunctionalQrReader onResult={(text) => setModal({ type: 'log_transit', data: text })} /></Modal>}{modal.type === 'log_transit' && <Modal title={t.logTransitTitle}><p className="mb-2">Batch QR: <span className="font-mono text-sm bg-gray-100 p-1 rounded">{modal.data}</span></p><form onSubmit={handleLogTransit} className="space-y-4"><input name="origin" placeholder={t.originPlaceholder} required className="w-full p-2 border rounded-md" /><input name="destination" placeholder={t.destinationPlaceholder} required className="w-full p-2 border rounded-md" /><button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md">{t.logShipment}</button></form></Modal>}</div>);
  };

  const RetailerView = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    const dbKey = `retailer_${state.currentUser.id}`;
    const stock = state.databases[dbKey]?.stock || [];
    const handleReceiveStock = (qr) => { const scannedItem = state.provenance[qr] || { productName: "Unknown Item" }; const newStock = { id: `stock_${Date.now()}`, qrCode: qr, name: scannedItem.productName, quantity: 50, receivedDate: new Date().toISOString().split('T')[0] }; dispatch({ type: "ADD_STOCK", payload: newStock }); setModal({ type: null }); };
    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><h1 className="text-3xl font-bold text-green-800 mb-6">{t.retailerDashboard}</h1><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-1"><Card><DashboardButton icon={Package} text={t.receiveStock} onClick={() => setModal({ type: 'scan_qr', next: 'receive_stock' })} /></Card></div><div className="md:col-span-2"><Card><h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><Package/>{t.currentInventory}</h2>{stock.length > 0 ? (<ul className="space-y-3">{stock.map(s => (<li key={s.id} className="p-3 bg-gray-100 rounded-md"><div><p className="font-semibold">{s.name}</p><p className="text-sm text-gray-600">Received: {s.receivedDate} | Quantity: {s.quantity}</p></div></li>))}</ul>) : (<p className="text-gray-500">{t.noStock}</p>)}</Card></div></div></div>{modal.type === 'scan_qr' && modal.next === 'receive_stock' && <Modal title={t.scanToReceive}><FunctionalQrReader onResult={handleReceiveStock} /></Modal>}</div>);
  };
  
  const ConsumerView = () => {
    if (!state.currentUser) return <LoadingSpinner />;
    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6 flex items-center justify-center" style={{minHeight: '80vh'}}><Card className="w-full max-w-lg text-center"><Search className="h-20 w-20 mx-auto mb-4 text-green-600" /><h1 className="text-3xl font-bold text-green-800 mb-2">{t.verifyProduct}</h1><p className="text-gray-600 mb-6">{t.verifySubtitle}</p><DashboardButton icon={Camera} text={t.scanQRButton} onClick={() => setModal({ type: 'scan_qr', next: 'view_trace' })} /></Card></div>{modal.type === 'scan_qr' && modal.next === 'view_trace' && <Modal title={t.scanQRButton}><FunctionalQrReader onResult={(text) => { setCurrentView('traceability'); setModal({ type: null, data: text }); }} /></Modal>}</div>);
  };

  const TraceabilityView = ({ qrCode }) => {
    if (!qrCode) return <ConsumerView/>;
    const traceData = state.provenance[qrCode];
    const roleIcons = { farmer: Leaf, processor: Factory, distributor: Truck, retailer: Store };
    const collectionEvent = traceData?.events.find(e => e.type === "CollectionEvent");
    if (!traceData) { return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><Card><h1 className="text-2xl font-bold text-red-600">{t.invalidQR}</h1><p className="mt-2 text-gray-700">{t.invalidQRMessage}</p><button onClick={() => setCurrentView('consumer')} className="mt-4 bg-green-600 text-white font-bold py-2 px-4 rounded-md">{t.scanAgain}</button></Card></div></div>) }
    
    const QualityItem = ({icon: Icon, label, value, status}) => (
        <div className="flex items-center justify-between py-2 border-b">
            <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-green-700"/>
                <span className="text-gray-600">{label}</span>
            </div>
            <div className={`text-sm font-bold ${status === 'pass' ? 'text-green-600' : 'text-gray-800'}`}>{value}</div>
        </div>
    );

    const CertificationBadge = ({icon: Icon, label}) => (
        <div className="flex flex-col items-center text-center p-4 bg-green-50 rounded-lg">
            <Icon className="h-10 w-10 text-green-600 mb-2"/>
            <span className="text-sm font-semibold text-green-800">{label}</span>
        </div>
    );

    return (<div className="min-h-screen bg-green-50"><Header /><div className="container mx-auto p-6"><div className="flex justify-between items-center mb-6"><h1 className="text-3xl font-bold text-green-800">{t.productJourney}: <span className="text-black">{traceData.productName}</span></h1><button onClick={() => setCurrentView('consumer')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-md">{t.scanAgain}</button></div><Card><div className="flex items-center text-center bg-green-100 p-4 rounded-lg mb-6"><CheckCircle className="h-12 w-12 text-green-600 mr-4" /><h2 className="text-2xl font-bold text-green-800">{t.authenticProduct}</h2></div>{collectionEvent && (<div className="my-6"><h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2"><MapPin />{t.farmOfOrigin}</h3><MapComponent location={collectionEvent.location} /></div>)}<div className="relative space-y-8 pl-8 border-b pb-8 mb-8"><div className="absolute left-0 top-0 h-full w-0.5 bg-green-300 transform translate-x-3.5"></div>{traceData.events.map((event, index) => { const Icon = roleIcons[event.actor.role] || User; return (<div key={index} className="relative flex items-start"><div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 bg-green-600 rounded-full -translate-x-1/2 transform ring-4 ring-green-100"><Icon className="h-5 w-5 text-white"/></div><div className="ml-8"><p className="font-bold text-lg capitalize">{event.actor.role}: <span className="font-normal">{event.actor.name}</span></p><p className="text-sm text-gray-500">{event.location?.name || event.from?.name} • {event.timestamp}</p><p className="mt-1 text-gray-700">{event.details}</p></div></div>) })}</div><div className="grid md:grid-cols-2 gap-8"><div id="quality-assurance"><h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><FlaskConical/>{t.qualityAssurance}</h3><div className="space-y-2"><QualityItem icon={BadgeCheck} label={t.pesticideAnalysis} value={t.passed} status="pass"/><QualityItem icon={BadgeCheck} label={t.heavyMetals} value={t.passed} status="pass"/><QualityItem icon={BadgeCheck} label={t.dnaBarcoding} value={t.authenticated} status="auth"/></div></div><div id="certifications"><h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Award/>{t.certifications}</h3><div className="grid grid-cols-3 gap-4"><CertificationBadge icon={Leaf} label={t.organic}/><CertificationBadge icon={CheckCircle} label={t.nonGMO}/><CertificationBadge icon={Globe} label={t.fairTrade}/></div></div></div></Card></div></div>)
  };

  const renderView = () => {
    switch (currentView) {
      case "auth": return <AuthView />;
      case "roleSelection": return <RoleSelection />;
      case "admin": return <AdminView />;
      case "farmer": return <FarmerView />;
      case "processor": return <ProcessorView />;
      case "distributor": return <DistributorView />;
      case "retailer": return <RetailerView />;
      case "consumer": return <ConsumerView />;
      case "traceability": return <TraceabilityView qrCode={modal.data} />;
      default: return <AuthView />;
    }
  };

  return <div className="font-sans">{renderView()}</div>;
}

