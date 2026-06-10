import { useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2"; // Import SweetAlert2
import { Eye, EyeOff, ChevronDown, Lock, Play } from "lucide-react";
import logo from '../../assets/logo.png';
import { Link } from "react-router";
import bbb from '../../assets/bbb.jpg'; // No curly braces
import ssl from '../../assets/ssl.jpg'; // No curly braces

export default function IdentityIQSignup() {
  // Define initial state values to easily reuse for resets
  const initialFormState = {
    firstName: "",
    mi: "",
    lastName: "",
    email: "",
    password: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    atCurrentAddress: true,
    agreeToTerms: false,
  };

  // 1. Define State for Form Fields
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [termsError, setTermsError] = useState(false);

  // 2. Handle input changes dynamically
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let formattedValue = value;
    if (name === "mi" && value) formattedValue = value.charAt(0).toUpperCase();

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : formattedValue,
    }));

    if (name === "agreeToTerms" && checked) {
      setTermsError(false);
    }
  };

  // 3. Handle Submit
  const handleNext = async (e) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      setTermsError(true);
      document.getElementById("terms-container")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setLoading(true);

    // Prepare variables expected by your EmailJS template
    const templateParams = {
      name: `${formData.firstName} ${formData.lastName}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      six_months_plus: formData.atCurrentAddress ? "Yes" : "No",
    };

    try {
      await emailjs.send(
        "service_buh9soh",
        "template_37v6fh8",
        templateParams,
        "nVWSwEE78N1DUHLdu"
      );

      // SweetAlert2 Success Popup
      Swal.fire({
        title: "Thank You!",
        text: "Your account credentials and information have been verified successfully.",
        icon: "success",
        confirmButtonColor: "#1696F5", // Matches your primary blue brand color
        confirmButtonText: "Continue to Billing",
        customClass: {
          popup: "rounded-2xl",
          confirmButton: "rounded-full px-6 py-3 font-semibold text-lg"
        }
      }).then((result) => {
        // --- Form Reset Logic triggers here after alert interaction ---
        setFormData(initialFormState);
        setTermsError(false);
        setShowPassword(false);

        if (result.isConfirmed) {
          // Optional: Place your router redirect code here, e.g., navigate('/billing')
        }
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      // SweetAlert2 Error Popup
      Swal.fire({
        title: "Submission Failed",
        text: "We ran into an issue saving your details. Please check your network and try again.",
        icon: "error",
        confirmButtonColor: "#374556",
        confirmButtonText: "Close"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#f5f5f5]">
      {/* Logo */}
      <div className="pt-6 flex justify-center">
        <Link to="/" className="transition-opacity hover:opacity-80">
          <img src={logo} alt="IdentityIQ" className="h-12 object-contain" />
        </Link>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-8 text-black">
        {/* Top Notice */}
        <div className="bg-[#374556] text-white h-[64px] rounded-sm flex items-center justify-center relative text-[20px]">
          Referred for rental or employment verification?
          <span className="underline ml-2 cursor-pointer">Click Here.</span>
          <button type="button" className="absolute right-6 text-2xl hover:opacity-70 transition-opacity">×</button>
        </div>

        {/* Steps */}
        <div className="mt-10 flex justify-center items-center">
          <div className="flex items-center w-[600px]">
            <div className="w-9 h-9 rounded-full bg-[#1696F5] text-white flex items-center justify-center font-semibold shadow-sm">
              1
            </div>
            <div className="flex-1 h-[1px] bg-gray-300"></div>
            <div className="w-9 h-9 rounded-full bg-gray-400 text-white flex items-center justify-center font-semibold">
              2
            </div>
          </div>
        </div>

        {/* Headings */}
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 mt-8">
          <div>
            <h2 className="text-[38px] font-bold text-[#344050]">1. Create Your Account</h2>
          </div>
          <div>
            <h2 className="text-[34px] font-light text-[#5c6670]">2. Billing Information</h2>
          </div>
        </div>

        {/* Main Content Form Wrapper */}
        <form onSubmit={handleNext} className="grid lg:grid-cols-[1fr_400px] gap-10 mt-8">
          {/* LEFT */}
          <div>
            <h3 className="text-[#374556] font-bold text-xl mb-4">ACCOUNT INFORMATION</h3>

            <div className="grid grid-cols-12 gap-4">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name*"
                required
                className="col-span-5 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />

              <input
                type="text"
                name="mi"
                value={formData.mi}
                onChange={handleChange}
                maxLength={1}
                placeholder="MI"
                className="col-span-2 input input-bordered h-[58px] bg-white text-center focus:outline-[#1696F5]"
              />

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name*"
                required
                className="col-span-5 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email*"
                required
                className="col-span-6 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />

              <div className="col-span-6 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password*"
                  required
                  className="w-full input input-bordered h-[58px] bg-white pr-12 focus:outline-[#1696F5]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
            </div>

            {/* Address */}
            <h3 className="text-[#374556] font-bold text-xl mt-10 mb-4">CURRENT ADDRESS</h3>

            <div className="grid grid-cols-12 gap-4">
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address*"
                required
                className="col-span-6 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City*"
                required
                className="col-span-6 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />

              <div className="col-span-6 relative">
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="select select-bordered w-full h-[58px] bg-white appearance-none focus:outline-[#1696F5]"
                >
                  <option value="">State*</option>
                  <option value="AL">Alabama</option>
                  <option value="AK">Alaska</option>
                  <option value="AZ">Arizona</option>
                  <option value="AR">Arkansas</option>
                  <option value="CA">California</option>
                  <option value="CO">Colorado</option>
                  <option value="CT">Connecticut</option>
                  <option value="DE">Delaware</option>
                  <option value="FL">Florida</option>
                  <option value="GA">Georgia</option>
                  <option value="HI">Hawaii</option>
                  <option value="ID">Idaho</option>
                  <option value="IL">Illinois</option>
                  <option value="IN">Indiana</option>
                  <option value="IA">Iowa</option>
                  <option value="KS">Kansas</option>
                  <option value="KY">Kentucky</option>
                  <option value="LA">Louisiana</option>
                  <option value="ME">Maine</option>
                  <option value="MD">Maryland</option>
                  <option value="MA">Massachusetts</option>
                  <option value="MI">Michigan</option>
                  <option value="MN">Minnesota</option>
                  <option value="MS">Mississippi</option>
                  <option value="MO">Missouri</option>
                  <option value="MT">Montana</option>
                  <option value="NE">Nebraska</option>
                  <option value="NV">Nevada</option>
                  <option value="NH">New Hampshire</option>
                  <option value="NJ">New Jersey</option>
                  <option value="NM">New Mexico</option>
                  <option value="NY">New York</option>
                  <option value="NC">North Carolina</option>
                  <option value="ND">North Dakota</option>
                  <option value="OH">Ohio</option>
                  <option value="OK">Oklahoma</option>
                  <option value="OR">Oregon</option>
                  <option value="PA">Pennsylvania</option>
                  <option value="RI">Rhode Island</option>
                  <option value="SC">South Carolina</option>
                  <option value="SD">South Dakota</option>
                  <option value="TN">Tennessee</option>
                  <option value="TX">Texas</option>
                  <option value="UT">Utah</option>
                  <option value="VT">Vermont</option>
                  <option value="VA">Virginia</option>
                  <option value="WA">Washington</option>
                  <option value="WV">West Virginia</option>
                  <option value="WI">Wisconsin</option>
                  <option value="WY">Wyoming</option>
                </select>
                <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <input
                type="text"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                placeholder="ZIP*"
                required
                className="col-span-6 input input-bordered h-[58px] bg-white focus:outline-[#1696F5]"
              />
            </div>

            {/* Checkboxes */}
            <div className="mt-8">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="atCurrentAddress"
                  checked={formData.atCurrentAddress}
                  onChange={handleChange}
                  className="checkbox checkbox-primary rounded-sm transition-transform active:scale-95"
                />
                <span className="text-[15px] text-gray-700">
                  I have been at my current address for six months or more.
                </span>
              </label>
            </div>

            <div
              id="terms-container"
              className={`mt-8 p-3 rounded-lg transition-all duration-300 ${termsError ? 'bg-red-50 border border-red-200' : 'bg-transparent'}`}
            >
              <label className="flex items-start gap-4 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  className={`w-5 h-5 mt-1 rounded border-2 transition-all appearance-none cursor-pointer flex items-center justify-center 
        ${formData.agreeToTerms
                      ? 'bg-[#1696F5] border-[#1696F5] checked:after:content-["✓"] checked:after:text-white checked:after:text-sm checked:after:font-bold'
                      : termsError
                        ? 'bg-white border-red-500 scale-105'
                        : 'bg-white border-gray-400 hover:border-[#1696F5]'
                    }`}
                />
                <p className="text-[14px] text-gray-700 leading-6 flex-1">
                  By checking this box and clicking ‘AGREE & NEXT’ you agree to be bound by the Terms of Service,
                  Privacy Policy, and to receive important notices and other communications electronically.
                </p>
              </label>
              {termsError && (
                <p className="text-red-500 text-xs font-semibold mt-2 ml-9">You must check this box to proceed</p>
              )}
            </div>

            <p className="text-[14px] text-gray-600 leading-7 mt-6 max-w-[760px]">
              You are providing express written consent for IDIQ, parties calling on behalf of IDIQ, network partners,
              or any authorized third party on their behalf to e-mail, or to call or text you...
            </p>
          </div>

          {/* RIGHT */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h3 className="text-[38px] font-bold text-[#374556] mb-6">Order Summary</h3>
              <div className="flex justify-between">
                <div>
                  <h4 className="text-[#1696F5] font-bold text-2xl">CreditScoreIQ</h4>
                  <div className="badge badge-outline mt-2">Trial</div>
                </div>
                <div className="text-right">
                  <p className="font-medium">7 Days for $1.00</p>
                  <p className="line-through text-gray-400">$37.99 / mo</p>
                  <p className="text-green-500 font-semibold">$32.99 / mo</p>
                </div>
              </div>
              <div className="mt-8">
                <h5 className="font-semibold mb-3">Features</h5>
                <ul className="space-y-2 text-gray-500">
                  <li>3 Bureau Credit Report & Scores</li>
                  <li>Enhanced Credit Monitoring</li>
                  <li>Identity Protection Monitoring</li>
                </ul>
                <button type="button" className="text-[#1696F5] font-semibold mt-3 hover:underline">More</button>
              </div>
              <div className="divider"></div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-[28px]">Total Due</span>
                <span className="font-bold text-[30px]">$1.00</span>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full h-[78px] rounded-full bg-[#1696F5] text-white font-bold text-3xl shadow-[0_15px_35px_rgba(22,150,245,0.35)] flex items-center justify-center gap-4 relative overflow-hidden disabled:bg-gray-400 transition-all active:scale-[0.99]"
            >
              {loading ? "SENDING..." : "AGREE & NEXT"}
              <div className="absolute right-3 w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                <Play fill="white" size={22} className={loading ? "animate-pulse" : ""} />
              </div>
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-20 flex flex-col items-center">
          <div className="flex items-center gap-3 text-gray-600">
            <Lock size={22} />
            <span className="text-lg">Privacy & Security Protected</span>
          </div>
          <div className="flex gap-6 mt-6">
            <div className="w-[90px] h-[70px] border rounded bg-white flex items-center justify-center">
              <img src={bbb} alt="BBB Accredited" className="max-h-full max-w-full object-contain" />
            </div>

            <div className="w-[130px] h-[70px] border rounded bg-white flex items-center justify-center">
              <img src={ssl} alt="SSL Secured" className="max-h-full max-w-full object-contain" />
            </div>
          </div>
          <p className="text-gray-500 mt-8 text-center">
            © 2026 IDIQ® provider of IdentityIQ® services | All Rights Reserved
          </p>
        </div>
      </div>
    </section>
  );
}