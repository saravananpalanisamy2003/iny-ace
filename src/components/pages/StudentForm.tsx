import React, { useState, FormEvent, ChangeEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
  studentid: string;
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
  quali: string;
  specify: string;
  ucs: string;
  email: string;
  phone: string;
  address: string;
  district: string;
  pincode: string;
  code: string;
  state: string;
  aadharno: string;
  acceptTerms: boolean;
  profile_image: File | null;
  sign: File | null;
  aadhaar_card: File | null;
}

const statesAndDistricts: { [key: string]: string[] } = {
  'Andhra Pradesh': ['Anantapur', 'Chittoor', 'East Godavari', 'Guntur', 'Krishna', 'Kurnool', 'Nellore', 'Prakasam', 'Srikakulam', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa'],
  'Arunachal Pradesh': ['Tawang', 'West Kameng', 'East Kameng', 'Papum Pare', 'Kurung Kumey', 'Kra Daadi', 'Lower Subansiri', 'Upper Subansiri', 'West Siang', 'East Siang', 'Siang', 'Upper Siang', 'Lower Siang', 'Lower Dibang Valley', 'Dibang Valley', 'Anjaw', 'Lohit', 'Namsai', 'Changlang', 'Tirap', 'Longding'],
  'Assam': ['Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang', 'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong', 'Karimganj', 'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari', 'Dima Hasao', 'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar', 'Tinsukia', 'Udalguri', 'West Karbi Anglong'],
  'Bihar': ['Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar', 'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur', 'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger', 'Muzaffarpur', 'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa', 'Samastipur', 'Saran', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali', 'West Champaran'],
  'Chhattisgarh': ['Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur', 'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariaband', 'Janjgir-Champa', 'Jashpur', 'Kabirdham', 'Kanker', 'Kondagaon', 'Korba', 'Koriya', 'Mahasamund', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon', 'Sukma', 'Surajpur', 'Surguja'],
  'Goa': ['North Goa', 'South Goa'],
  'Gujarat': ['Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad', 'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhoomi Dwarka', 'Gandhinagar', 'Gir Somnath', 'Jamnagar', 'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada', 'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad'],
  'Haryana': ['Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar', 'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Panchkula', 'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'],
  'Himachal Pradesh': ['Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti', 'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una'],
  'Jharkhand': ['Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahebganj', 'Seraikela-Kharsawan', 'Simdega', 'West Singhbhum'],
  'Karnataka': ['Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban', 'Bidar', 'Chamarajanagar', 'Chikballapur', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayapura', 'Yadgir'],
  'Kerala': ['Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam', 'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad'],
  'Madhya Pradesh': ['Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior', 'Harda', 'Hoshangabad', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Mandla', 'Mandsaur', 'Morena', 'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha'],
  'Maharashtra': ['Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolahpur', 'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'],
  'Manipur': ['Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West', 'Jiribam', 'Kakching', 'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul'],
  'Meghalaya': ['East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills', 'North Garo Hills', 'Ri Bhoi', 'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills', 'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills'],
  'Mizoram': ['Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit', 'Saiha', 'Saitual', 'Serchhip'],
  'Nagaland': ['Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Mokokchung', 'Mon', 'Noklak', 'Peren', 'Phek', 'Tuensang', 'Wokha', 'Zunheboto'],
  'Odisha': ['Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh', 'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh'],
  'Punjab': ['Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Mansa', 'Moga', 'Muktsar', 'Nawanshahr', 'Pathankot', 'Patiala', 'Rupnagar', 'Sangrur', 'SAS Nagar', 'Tarn Taran'],
  'Rajasthan': ['Ajmer', 'Alwar', 'Banswara', 'Baran', 'Barmer', 'Bharatpur', 'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa', 'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kota', 'Nagaur', 'Pali', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur'],
  'Sikkim': ['East Sikkim', 'North Sikkim', 'South Sikkim', 'West Sikkim'],
  'Tamil Nadu': ['Ariyalur', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul', 'Erode', 'Kanchipuram', 'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Salem', 'Sivaganga', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 'Viluppuram', 'Virudhunagar'],
  'Telangana': ['Adilabad', 'Bhadradri Kothagudem', 'Hyderabad', 'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy', 'Karimnagar', 'Khammam', 'Komaram Bheem', 'Mahabubabad', 'Mahbubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri', 'Nagarkurnool', 'Nalgonda', 'Nirmal', 'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Rangareddy', 'Sangareddy', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal Rural', 'Warangal Urban', 'Yadadri Bhuvanagiri'],
  'Tripura': ['Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala', 'South Tripura', 'Unakoti', 'West Tripura'],
  'Uttar Pradesh': ['Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh', 'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti', 'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah', 'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar', 'Ghaziabad', 'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun', 'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi', 'Kushinagar', 'Lakhimpur Kheri', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Pilibhit', 'Pratapgarh', 'Prayagraj', 'Raebareli', 'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur', 'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra', 'Sultanpur', 'Unnao', 'Varanasi'],
  'Uttarakhand': ['Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar', 'Nainital', 'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi'],
  'West Bengal': ['Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 'Darjeeling', 'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram', 'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia', 'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur', 'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas', 'Uttar Dinajpur'],
  'Andaman and Nicobar Islands': ['Nicobar', 'North and Middle Andaman', 'South Andaman'],
  'Chandigarh': ['Chandigarh'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Dadra and Nagar Haveli', 'Daman', 'Diu'],
  'Delhi': ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'North East Delhi', 'North West Delhi', 'Shahdara', 'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi'],
  'Jammu and Kashmir': ['Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua', 'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba', 'Shopian', 'Srinagar', 'Udhampur'],
  'Ladakh': ['Kargil', 'Leh'],
  'Lakshadweep': ['Lakshadweep'],
  'Puducherry': ['Karaikal', 'Mahe', 'Puducherry', 'Yanam']
};

const MultiStepForm: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    studentid: '',
    course: '', batch: '', duration: '', name: '', fname: '', gender: '', occupation: '',
    dob: '', age: '', bgroup: '', quali: '', specify: '', ucs: '', email: '', phone: '',
    address: '', district: '', pincode: '', code: 'India', state: '', aadharno: '', acceptTerms: false,
    profile_image: null, sign: null, aadhaar_card: null,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // Generate unique Student ID on component mount
 useEffect(() => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const datePart = `${year}${month}`;
  
  // Get the current counter for the month from localStorage
  const storageKey = `inymart_counter_${datePart}`;
  let counter = parseInt(localStorage.getItem(storageKey) || '0', 10) + 1;
  
  // Ensure counter is four digits
  const counterStr = String(counter).padStart(4, '0');
  const generatedId = `INYM-${datePart}-${counterStr}`;
  
  // Update form data with the generated ID
  setFormData(prev => ({ ...prev, studentid: generatedId }));
  
  // Save the incremented counter back to localStorage
  localStorage.setItem(storageKey, counter.toString());
}, []);

  const setDurationBasedOnCourse = (course: string) => {
    switch (course) {
      case 'Masters in Digital Marketing':
        return '120 days';
      case 'Diploma in Social Media Marketing':
        return '45 days';
      case 'Internship':
        return '30 days';
      case 'Workshop':
        return '15 days';
      default:
        return '';
    }
  };

  const validateStep = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (step === 1) {
      if (!formData.course) newErrors.course = 'Please select a course';
      if (!formData.batch) newErrors.batch = 'Please select a batch';
      if (!formData.duration) newErrors.duration = 'Please enter course duration';
    } else if (step === 2) {
      if (!formData.name) newErrors.name = 'Full name is required';
      if (!formData.fname) newErrors.fname = "Father's name is required";
      if (!formData.gender) newErrors.gender = 'Please select gender';
      if (!formData.occupation) newErrors.occupation = 'Occupation is required';
      if (!formData.dob) newErrors.dob = 'Date of birth is required';
      if (!formData.age) newErrors.age = 'Age is required';
      if (!formData.bgroup) newErrors.bgroup = 'Please select blood group';
      if (!formData.profile_image) newErrors.profile_image = 'Profile photo is required';
    } else if (step === 3) {
      if (!formData.email) newErrors.email = 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email || '')) newErrors.email = 'Invalid email format';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!/^\d{10}$/.test(formData.phone || '')) newErrors.phone = 'Phone must be 10 digits';
      if (!formData.address) newErrors.address = 'Address is required';
      if (!formData.district) newErrors.district = 'Please select district';
      if (!formData.pincode) newErrors.pincode = 'Pincode is required';
      if (!/^\d{6}$/.test(formData.pincode || '')) newErrors.pincode = 'Pincode must be 6 digits';
      if (!formData.state) newErrors.state = 'Please select state';
      if (!formData.aadharno) newErrors.aadharno = 'Aadhaar number is required';
      if (!/^\d{12}$/.test(formData.aadharno || '')) newErrors.aadharno = 'Aadhaar must be 12 digits';
      if (!formData.aadhaar_card) newErrors.aadhaar_card = 'Aadhaar card is required';
      if (!formData.sign) newErrors.sign = 'Signature is required';
    } else if (step === 4) {
      if (!formData.quali) newErrors.quali = 'Please select qualification';
      if (formData.quali === 'Other' && !formData.specify) newErrors.specify = 'Please specify qualification';
      if (!formData.ucs) newErrors.ucs = 'University/College is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updatedFormData = { ...prev, [name]: value };
      if (name === 'course') {
        updatedFormData.duration = setDurationBasedOnCourse(value);
      }
      if (name === 'state') {
        updatedFormData.district = '';
      }
      return updatedFormData;
    });
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) setFormData(prev => ({ ...prev, [name]: files[0] }));
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const nextStep = () => {
    if (validateStep()) setStep(prev => prev + 1);
    else toast.error('Please fill all required fields correctly', { position: 'top-center' });
  };

  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validateStep() && formData.acceptTerms) {
      setIsSubmitting(true);
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value instanceof File) formDataToSend.append(key, value);
        else formDataToSend.append(key, value.toString());
      });
      try {
        const response = await fetch('/api/sample_application_db.php', { method: 'POST', body: formDataToSend });
        const result = await response.json();
        toast.success(result.message, { position: 'top-center' });
        setTimeout(() => navigate('/'), 3000);
      } catch (error) {
        toast.error('Submission failed. Please try again.', { position: 'top-center' });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      toast.error('Please accept terms and fill all fields correctly', { position: 'top-center' });
    }
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.5, ease: 'easeIn' } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-900 to-gray-900 flex items-center justify-center p-4">
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
      <motion.div 
        className="bg-gray-800 bg-opacity-95 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-6xl p-6 md:p-10"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h1 className="text-4xl font-extrabold text-orange-400 mb-4 text-center tracking-tight">Join Inymart Academy</h1>
        <p className="text-orange-200 text-center mb-8 text-lg">Embark on your learning journey with us!</p>

        {/* Progress Bar */}
        <div className="flex justify-between mb-10">
          {['Course Details', 'Personal Details', 'Contact Details', 'Education', 'Submit'].map((stepName, index) => (
            <div key={index} className="flex-1 text-center">
              <motion.div 
                className={`w-10 h-10 md:w-12 md:h-12 mx-auto rounded-full flex items-center justify-center ${step > index + 1 ? 'bg-orange-500' : step === index + 1 ? 'bg-orange-400' : 'bg-gray-600'} text-white mb-2 md:mb-3 shadow-lg`}
                animate={{ scale: step === index + 1 ? 1.1 : 1 }}
                transition={{ duration: 0.3 }}
              >
                {step > index + 1 ? '✓' : index + 1}
              </motion.div>
              <span className="text-xs md:text-sm text-gray-300 font-medium">{stepName}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Course <span className="text-orange-400">*</span></label>
                  <select name="course" value={formData.course} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                    <option value="">Select course</option>
                    <option value="Masters in Digital Marketing">Masters in Digital Marketing</option>
                    <option value="Diploma in Social Media Marketing">Diploma in Social Media Marketing</option>
                    <option value="Internship">Internship</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                  {errors.course && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.course}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Batch <span className="text-orange-400">*</span></label>
                  <select name="batch" value={formData.batch} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                    <option value="">Select batch</option>
                    <option value="Morning Batch">Morning Batch</option>
                    <option value="Afternoon Batch">Afternoon Batch</option>
                    <option value="Evening Batch">Evening Batch</option>
                  </select>
                  {errors.batch && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.batch}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Duration <span className="text-orange-400">*</span></label>
                  <input type="text" name="duration" value={formData.duration} readOnly className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                  {errors.duration && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.duration}</p>}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Profile Photo <span className="text-orange-400">*</span></label>
                  <input type="file" name="profile_image" accept="image/jpeg,image/png,image/gif" onChange={handleFileChange} className="mt-1 block w-full text-gray-300 bg-gray-700 rounded-lg p-2 md:p-3 border border-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-orange-500 file:text-white hover:file:bg-orange-400 transition-all duration-300" />
                  {errors.profile_image && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.profile_image}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Full Name <span className="text-orange-400">*</span></label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter your full name" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.name && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Father's Name <span className="text-orange-400">*</span></label>
                    <input type="text" name="fname" value={formData.fname} onChange={handleInputChange} placeholder="Enter your father's name" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.fname && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.fname}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Gender <span className="text-orange-400">*</span></label>
                    <select name="gender" value={formData.gender} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.gender}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Occupation <span className="text-orange-400">*</span></label>
                    <input type="text" name="occupation" value={formData.occupation} onChange={handleInputChange} placeholder="Enter your occupation" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.occupation && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.occupation}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Date of Birth <span className="text-orange-400">*</span></label>
                    <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.dob && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.dob}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Age <span className="text-orange-400">*</span></label>
                    <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.age && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.age}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Blood Group <span className="text-orange-400">*</span></label>
                    <select name="bgroup" value={formData.bgroup} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                      <option value="">Select blood group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                    {errors.bgroup && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.bgroup}</p>}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Email Address <span className="text-orange-400">*</span></label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter your email" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                  {errors.email && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Phone Number <span className="text-orange-400">*</span></label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Enter 10-digit phone number" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                  {errors.phone && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Address <span className="text-orange-400">*</span></label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} placeholder="Enter your full address" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" rows={4} />
                  {errors.address && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.address}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Country <span className="text-orange-400">*</span></label>
                    <select name="code" value={formData.code} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                      <option value="India">India</option>
                    </select>
                    {errors.code && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.code}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">State <span className="text-orange-400">*</span></label>
                    <select name="state" value={formData.state} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                      <option value="">Select state</option>
                      {Object.keys(statesAndDistricts).map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                    {errors.state && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.state}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">District <span className="text-orange-400">*</span></label>
                    <select name="district" value={formData.district} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                      <option value="">Select district</option>
                      {formData.state && statesAndDistricts[formData.state]?.map(district => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                    {errors.district && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.district}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Pincode <span className="text-orange-400">*</span></label>
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="Enter 6-digit pincode" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.pincode && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.pincode}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Aadhaar Number <span className="text-orange-400">*</span></label>
                    <input type="text" name="aadharno" value={formData.aadharno} onChange={handleInputChange} placeholder="Enter 12-digit Aadhaar number" className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.aadharno && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.aadharno}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Aadhaar Card <span className="text-orange-400">*</span></label>
                    <input type="file" name="aadhaar_card" accept="image/jpeg,image/png,image/gif,application/pdf" onChange={handleFileChange} className="mt-1 block w-full text-gray-300 bg-gray-700 rounded-lg p-2 md:p-3 border border-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-orange-500 file:text-white hover:file:bg-orange-400 transition-all duration-300" />
                    {errors.aadhaar_card && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.aadhaar_card}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Signature <span className="text-orange-400">*</span></label>
                    <input type="file" name="sign" accept="image/jpeg,image/png,image/gif" onChange={handleFileChange} className="mt-1 block w-full text-gray-300 bg-gray-700 rounded-lg p-2 md:p-3 border border-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-orange-500 file:text-white hover:file:bg-orange-400 transition-all duration-300" />
                    {errors.sign && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.sign}</p>}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Qualification <span className="text-orange-400">*</span></label>
                  <select name="quali" value={formData.quali} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300">
                    <option value="">Select qualification</option>
                    <option value="High School">High School</option>
                    <option value="Bachelor's">Bachelor's</option>
                    <option value="Master's">Master's</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.quali && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.quali}</p>}
                </div>
                {formData.quali === 'Other' && (
                  <div>
                    <label className="block text-sm font-medium text-orange-200 mb-2">Specify Qualification</label>
                    <input type="text" name="specify" value={formData.specify} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                    {errors.specify && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.specify}</p>}
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">University/College <span className="text-orange-400">*</span></label>
                  <input type="text" name="ucs" value={formData.ucs} onChange={handleInputChange} className="mt-1 block w-full rounded-lg bg-gray-700 border-gray-600 text-white focus:ring-orange-400 focus:border-orange-400 p-2 md:p-3 transition-all duration-300" />
                  {errors.ucs && <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.ucs}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-200 mb-2">Terms and Conditions <span className="text-orange-400">*</span></label>
                  <ul className="list-disc list-inside text-gray-300 space-y-3 mt-3 bg-gray-700 p-4 md:p-6 rounded-lg">
                    <li>The class must be taken in English & Tamil.</li>
                    <li>Do not take more than 10 days leave.</li>
                    <li>Attend all student meetings.</li>
                    <li>Fees are non-refundable.</li>
                    <li>Pay fees by due date to avoid penalties.</li>
                    <li>Participate 100% in activities.</li>
                  </ul>
                  <div className="mt-4 flex items-center">
                    <input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))} className="h-4 w-4 md:h-5 md:w-5 text-orange-400 focus:ring-orange-400 border-gray-600 rounded" />
                    <label className="ml-2 md:ml-3 text-sm text-gray-300">I accept the terms and conditions</label>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" variants={formVariants} initial="hidden" animate="visible" exit="exit" className="text-center space-y-6">
                <h2 className="text-3xl font-bold text-orange-400 mb-4">Review and Submit</h2>
                <p className="text-gray-300 mb-6 text-lg">Please review your details before submitting your application.</p>
                <motion.button 
                  type="submit" 
                  className="py-2 md:py-3 px-6 md:px-8 bg-orange-500 text-white rounded-lg hover:bg-orange-400 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting...
                    </div>
                  ) : (
                    'Submit Application'
                  )}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            <motion.button 
              type="button" 
              onClick={prevStep} 
              disabled={step === 1 || isSubmitting} 
              className="py-2 md:py-3 px-6 bg-gray-600 text-white rounded-lg hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              whileHover={{ scale: step === 1 || isSubmitting ? 1 : 1.05 }}
              whileTap={{ scale: step === 1 || isSubmitting ? 1 : 0.95 }}
            >
              Back
            </motion.button>
            {step < 5 && (
              <motion.button 
                type="button" 
                onClick={nextStep} 
                disabled={isSubmitting}
                className="py-2 md:py-3 px-6 bg-orange-500 text-white rounded-lg hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
                whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
              >
                Next
              </motion.button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default MultiStepForm;