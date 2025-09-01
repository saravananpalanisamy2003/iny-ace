
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, GraduationCap, Upload, Check, ChevronDown, FileText, Award } from 'lucide-react';

// --- INTERFACE ---
interface FormData {
  course: string;
  batch: string;
  duration: string;
  name: string;
  fname: string;
  gender: string;
  occupation: string;
  dob: string;
  age: string;
  bgroup: string;
  profile_image: File | null;
  email: string;
  phone: string;
  address: string;
  district: string;
  pincode: string;
  code: string;
  state: string;
  studentid: string;
  aadharno: string;
  aadhaar_card: File | null;
  sign: File | null;
  quali: string;
  specify: string;
  ucs: string;
  acceptTerms: boolean;
}

const Registration: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    course: '', batch: '', duration: '', name: '', fname: '', gender: '',
    occupation: '', dob: '', age: '', bgroup: '', profile_image: null,
    email: '', phone: '', address: '', district: '', pincode: '', code: 'India',
    state: '', studentid: '', aadharno: '', aadhaar_card: null, sign: null,
    quali: '', specify: '', ucs: '', acceptTerms: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const steps = [
    { id: 'course', title: 'Course Details', icon: GraduationCap },
    { id: 'personal', title: 'Personal Details', icon: User },
    { id: 'contact', title: 'Contact Details', icon: Mail },
    { id: 'education', title: 'Qualification', icon: Award },
    { id: 'terms', title: 'Submit Application', icon: FileText }
  ];

  const courses = ['Masters in Digital Marketing', 'Social Media Marketing', 'Internship', 'Workshop'];
  const courseDurations: Record<string, string> = {
    'Masters in Digital Marketing': '120 days',
    'Social Media Marketing': '45 days',
    'Internship': '30 days',
    'Workshop': '15 days'
  };
  const batches = ['Morning (9AM - 12PM)', 'Afternoon (1PM - 4PM)', 'Evening (5PM - 8PM)'];
  const genders = ['Male', 'Female', 'Other'];
  const occupations = ['Student', 'Employed', 'Self-Employed', 'Unemployed', 'Other'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const qualifications = ['High School', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Other'];
  const countries = ['India'];
  const indianStates = [
    "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
    "Kerala", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];
  const stateDistricts: Record<string, string[]> = {
    "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"],
    "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "Prakasam", "SPS Nellore", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
    "Arunachal Pradesh": ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kra Daadi", "Kurung Kumey", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Papum Pare", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
    "Assam": ["Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Tinsukia", "Udalguri", "West Karbi Anglong"],
    "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
    "Chandigarh": ["Chandigarh"],
    "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sukma", "Surajpur", "Surguja"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
    "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
    "Goa": ["North Goa", "South Goa"],
    "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"],
    "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Mewat", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
    "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
    "Jammu and Kashmir": ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kargil", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Leh", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
    "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Kodarma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"],
    "Karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir"],
    "Kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
    "Lakshadweep": ["Lakshadweep"],
    "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Niwari", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
    "Maharashtra": ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
    "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
    "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
    "Mizoram": ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"],
    "Nagaland": ["Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Noklak", "Peren", "Phek", "Tuensang", "Wokha", "Zunheboto"],
    "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
    "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"],
    "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Mohali", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran"],
    "Rajasthan": ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Ganganagar", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Tonk", "Udaipur"],
    "Sikkim": ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
    "Tamil Nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
    "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalapally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal–Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Siricilla", "Ranga Reddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal Rural", "Warangal Urban", "Yadadri Bhuvanagiri"],
    "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
    "Uttar Pradesh": ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
    "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
    "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"]
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    let newFormData = { ...formData, [field]: value };
    if (field === 'course') {
      newFormData.duration = courseDurations[value] || '';
    }
    if (field === 'state') {
      newFormData.district = ''; // Reset district when state changes
    }
    setFormData(newFormData);
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (field: keyof FormData, file: File | null) => {
    setFormData(prev => ({ ...prev, [field]: file }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    switch (step) {
      case 0:
        if (!formData.course) newErrors.course = 'Please select a course';
        if (!formData.batch) newErrors.batch = 'Please select a batch';
        if (!formData.duration) newErrors.duration = 'Duration is required (auto-set based on course)';
        break;
      case 1:
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.fname) newErrors.fname = 'Father\'s name is required';
        if (!formData.gender) newErrors.gender = 'Please select a gender';
        if (!formData.occupation) newErrors.occupation = 'Occupation is required';
        if (!formData.dob) newErrors.dob = 'Date of birth is required';
        if (!formData.age) newErrors.age = 'Age is required';
        if (!formData.bgroup) newErrors.bgroup = 'Blood group is required';
        if (!formData.profile_image) newErrors.profile_image = 'Profile image is required';
        break;
      case 2:
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.address) newErrors.address = 'Address is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.district) newErrors.district = 'District is required';
        if (!formData.pincode) newErrors.pincode = 'Pincode is required';
        if (!formData.code) newErrors.code = 'Country is required';
        if (!formData.studentid) newErrors.studentid = 'Student ID is required';
        if (!formData.aadharno) newErrors.aadharno = 'Aadhar number is required';
        if (!formData.aadhaar_card) newErrors.aadhaar_card = 'Aadhar card upload is required';
        if (!formData.sign) newErrors.sign = 'Signature upload is required';
        break;
      case 3:
        if (!formData.quali) newErrors.quali = 'Qualification is required';
        if (!formData.specify) newErrors.specify = 'Specify qualification is required';
        if (!formData.ucs) newErrors.ucs = 'University / College is required';
        break;
      case 4:
        if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the terms';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'profile_image' || key === 'aadhaar_card' || key === 'sign') {
        if (value instanceof File) {
          formDataToSend.append(key, value);
        }
      } else if (key !== 'acceptTerms') {
        formDataToSend.append(key, value as string);
      }
    });

    try {
      const response = await fetch('/public/api/sample_application_db.php', {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      const result = await response.text();
      alert('🎉 Registration submitted successfully!');
      navigate('/');
    } catch (error) {
      console.error('Submission error:', error);
      alert('Error submitting registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // RENDER FUNCTION FOR FORM STEPS
  const renderStepContent = () => {
    // --- Reusable Field Components ---
    const SelectInput = ({ label, field, options, error, required = true }: any) => (
      <div>
        <label className="block text-sm font-medium text-orange-200 mb-2">{label} {required && '*'}</label>
        <div className="relative">
          <select
            name={field}
            value={formData[field]}
            onChange={(e) => handleInputChange(field, e.target.value)}
            className="w-full p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-700 bg-opacity-100 text-gray-200 placeholder-gray-400"
          >
            <option value="">{`Select ${label.toLowerCase()}...`}</option>
            {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          {/* <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" /> */}
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
    );

    const TextInput = ({ label, field, error, placeholder, type = 'text', required = true, readOnly = false }: any) => (
      <div>
        <label className="block text-sm font-medium text-orange-200 mb-2">{label} {required && '*'}</label>
        <input
          type={type}
          name={field}
          value={formData[field] || ''}
          onChange={(e) => !readOnly && handleInputChange(field, e.target.value)}
          readOnly={readOnly}
          className="w-full p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-700 bg-opacity-50 text-gray-200 placeholder-gray-400"
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        />
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
    );

    const FileInput = ({ label, field, error, accept, required = true }: any) => (
      <div>
        <label className="block text-sm font-medium text-orange-200 mb-2">{label} {required && '*'}</label>
        <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-orange-500 transition-colors bg-gray-700 bg-opacity-50">
          <input
            type="file"
            name={field}
            accept={accept}
            onChange={(e) => handleFileUpload(field, e.target.files?.[0] || null)}
            className="hidden"
            id={`${field}-upload`}
          />
          <label htmlFor={`${field}-upload`} className="cursor-pointer">
            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
            <span className="text-orange-400 font-medium">Choose File</span>
            <span className="text-gray-400 ml-2 block text-sm truncate">{formData[field] ? (formData[field] as File).name : 'No file chosen'}</span>
          </label>
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>
    );

    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <SelectInput label="Course" field="course" options={courses} error={errors.course} />
            <SelectInput label="Batch" field="batch" options={batches} error={errors.batch} />
            <TextInput label="Duration" field="duration" error={errors.duration} readOnly={true} />
          </div>
        );
      case 1:
        return (
          <div className="space-y-6">
            <FileInput label="Profile Image" field="profile_image" error={errors.profile_image} accept=".jpg,.jpeg,.png,.gif" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput label="Full Name" field="name" error={errors.name} />
              <TextInput label="Father's Name" field="fname" error={errors.fname} />
              <SelectInput label="Gender" field="gender" options={genders} error={errors.gender} />
              <SelectInput label="Occupation" field="occupation" options={occupations} error={errors.occupation} />
              <TextInput label="Date Of Birth" field="dob" error={errors.dob} type="date" />
              <TextInput label="Age" field="age" error={errors.age} type="number" />
            </div>
            <SelectInput label="Blood Group" field="bgroup" options={bloodGroups} error={errors.bgroup} />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput label="Email Address" field="email" error={errors.email} type="email" />
              <TextInput label="Phone Number" field="phone" error={errors.phone} type="tel" />
            </div>
            <TextInput label="Address" field="address" error={errors.address} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectInput label="Country" field="code" options={countries} error={errors.code} />
              <SelectInput label="State" field="state" options={indianStates} error={errors.state} />
              <SelectInput label="District" field="district" options={stateDistricts[formData.state] || []} error={errors.district} />
              <TextInput label="Pincode" field="pincode" error={errors.pincode} />
            </div>
            <TextInput label="Student ID" field="studentid" error={errors.studentid} placeholder="Enter student ID" />
            <TextInput label="Aadhar Number" field="aadharno" error={errors.aadharno} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FileInput label="Aadhar Card" field="aadhaar_card" error={errors.aadhaar_card} accept=".jpg,.jpeg,.png,.gif" />
              <FileInput label="Signature" field="sign" error={errors.sign} accept=".jpg,.jpeg,.png,.gif" />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <SelectInput label="Highest Qualification" field="quali" options={qualifications} error={errors.quali} />
            <TextInput label="Specify Qualification" field="specify" placeholder="e.g., B.Sc. in Computer Science" error={errors.specify} />
            <TextInput label="University / College" field="ucs" placeholder="Name of your institution" error={errors.ucs} />
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-gray-800 bg-opacity-70 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-orange-300">Terms and Conditions</h3>
              <div className="space-y-3 text-sm text-gray-300 max-h-48 overflow-y-auto pr-2">
                <p>• Classes are available in English & Tamil.</p>
                <p>• A maximum of 10 days leave is permitted, with prior information to the office.</p>
                <p>• Attendance at all student meetings is mandatory.</p>
                <p>• Registration and course fees are non-refundable under any circumstances.</p>
              </div>
              <div className="mt-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                    className="w-5 h-5 text-orange-500 bg-gray-700 border-gray-600 rounded focus:ring-orange-500"
                  />
                  <span className="text-gray-300">I accept the Terms and Conditions *</span>
                </label>
                {errors.acceptTerms && <p className="text-red-400 text-sm mt-2">{errors.acceptTerms}</p>}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen p-4 sm:p-8 flex items-center justify-center"
      style={{
        backgroundImage: 'linear-gradient(to bottom, #0f172a, #1e293b)',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-md">
              <GraduationCap className="text-white w-7 h-7" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-orange-200">Student Application</h1>
          <p className="text-base text-orange-300 mt-2">Embark on your learning journey with us.</p>
        </div>

        {/* --- Progress Steps --- */}
        <div className="mb-8">
          <div className="flex items-center">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                    index <= currentStep ? 'bg-orange-500 border-orange-500 text-white' : 'bg-gray-700 border-gray-600 text-orange-400'
                  }`}>
                    {index < currentStep ? <Check className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
                  </div>
                  <p className={`text-xs text-center mt-2 font-medium ${
                    index <= currentStep ? 'text-orange-300' : 'text-gray-400'
                  }`}>{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 transition-colors duration-300 rounded-full ${
                    index < currentStep ? 'bg-orange-500' : 'bg-gray-600'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* --- Form Container --- */}
        <motion.div
          className="bg-gray-800 rounded-xl shadow-xl p-6 sm:p-8 border border-gray-700 bg-opacity-70 backdrop-filter backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>

            {/* --- Navigation Buttons --- */}
            <div className="flex justify-between mt-8">
              <motion.button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-5 py-2.5 rounded-md font-medium transition-all duration-300 bg-gray-600 text-gray-200 hover:bg-gray-500 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed"
                whileHover={{ scale: currentStep > 0 ? 1.05 : 1 }}
                whileTap={{ scale: currentStep > 0 ? 0.95 : 1 }}
              >
                Previous
              </motion.button>

              {currentStep < steps.length - 1 ? (
                <motion.button
                  type="button"
                  onClick={nextStep}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-md font-medium shadow-md"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next Step
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-md font-medium shadow-md disabled:opacity-60 disabled:cursor-wait"
                  whileHover={{ scale: !isSubmitting ? 1.05 : 1 }}
                  whileTap={{ scale: !isSubmitting ? 0.95 : 1 }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </motion.button>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Registration;