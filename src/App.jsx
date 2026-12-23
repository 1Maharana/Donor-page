import { useEffect, useState } from "react";
import {
  Landmark, HeartHandshake, GraduationCap, 
  IndianRupee, ArrowUpRight, ChevronLeft, ChevronRight, 
} from "lucide-react";
import "./App.css";

const slides = [
  {
    image: "/imran-molla-C4JSjlO6GV8-unsplash%201.webp",
    title: "A community that moves discovery forward.",
    caption: "Support the people and ideas shaping tomorrow.",
  },
  {
    image: "/imran-molla-C4JSjlO6GV8-unsplash%202.webp",
    title: "Every opportunity begins with support.",
    caption: "Help students learn, explore and achieve more.",
  },
  {
    image: "/imran-molla-C4JSjlO6GV8-unsplash%203.webp",
    title: "Be part of the IISc story.",
    caption: "Your contribution can make a lasting difference.",
  },
];

const projectOptions = [
  "AANA UG Women Fellowships",
  "Alumni Drives",
  "Prof R Kumar Fund",
  "Prof S Ranganathan Research Fund",
  "Student Support",
  "Support for Research",
  "Medical School/Hospital",
  "Women Students Support Fund",
  "Others",
];


const departmentOptions = [
  "Aerospace Engineering (AE)",
  "Biochemistry (BC)",
  "Bioengineering (BE)",
  "Centre for Atmospheric and Oceanic Sciences (CAOS)",
  "Centre for Continuing Education",
  "Centre for Earth Sciences (CEaS)",
  "Centre for Ecological Sciences (CES)",
  "Centre for High Energy Physics (CHEP)",
  "Centre for Infrastructure, Sustainable Transportation and Urban Planning (CiSTUP)",
  "Centre for Nano Science and Engineering (CeNSE)",
  "Centre for NeuroScience (CNS)",
  "Centre for Product Design and Manufacturing (CPDM)",
  "Centre for Sustainable Technologies (CST)",
  "Chemical Engineering (CE)",
  "Civil Engineering (CIE)",
  "Computational and Data Sciences (CDS)",
  "Computer Science and Automation (CSA)",
  "Developmental Biology and Genetics (DBG)",
  "Divecha Centre for Climate Change (DCCC)",
  "Electrical Communication Engineering (ECE)",
  "Electrical Engineering (EE)",
  "Electronic Systems Engineering (ESE)",
  "Inorganic and Physical Chemistry (IPC)",
  "Instrumentation and Applied Physics (IAP)",
  "Interdisciplinary Centre for Energy Research (ICER)",
  "Interdisciplinary Centre for Water Research (ICWaR)",
  "Management Studies",
  "Materials Engineering (MAT ENG)",
  "Materials Research Centre (MRC)",
  "Mathematics (MA)",
  "Mechanical Engineering (ME)",
  "Microbiology and Cell Biology (MCB)",
  "Molecular Biophysics Unit (MBU)",
  "Organic Chemistry (OC)",
  "Physics (PHY)",
  "Robert Bosch Centre for Cyber Physical Systems (RBCCPS)",
  "Solid State and Structural Chemistry Unit (SSSCU)",
];

const graduationYears = Array.from({ length: 2026 - 1950 + 1 }, (_, index) => 1950 + index);

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  receiptPreference: "",
  isAlumni: "yes",
  department: "",
  graduationYear: "",
  donationType: "odaa",
  amount: "",
  project: "",
  reunionHeads: "",
  requires80G: "",
  pan: "",
  remarks: "",
  donateAnonymously: false,
};

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(false), [form]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const update = (field, value) => {
    setForm((current) => {
      const next = {
        ...current,
        [field]: value,
        ...(field === "donationType" ? { project: "", reunionHeads: "", amount: "", requires80G: "", pan: "" } : {}),
      };
      if (field === "amount" && Number(value) < 10000) {
        next.requires80G = "";
        next.pan = "";
      }
      return next;
    });
    setErrors((current) => ({ ...current, [field]: "", requires80G: "", pan: "" }));
  };

  const setHeads = (count) => {
    const total = count * 2000;
    setForm((current) => ({ ...current, reunionHeads: count ? String(count) : "", amount: count ? String(total) : "", requires80G: total >= 10000 ? current.requires80G : "", pan: total >= 10000 ? current.pan : "" }));
    setErrors((current) => ({ ...current, reunionHeads: "", amount: "", requires80G: "", pan: "" }));
  };

  const donationAmount = Number(form.amount) || 0;
  const show80GOptions = donationAmount >= 10000;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) nextErrors.phone = "Enter a 10-digit mobile number.";
    if (!form.donationType) nextErrors.donationType = "Choose a donation category.";
    if (form.donationType === "odaa" && !form.project) nextErrors.project = "Choose a project.";
    if (form.donationType === "reunion" && !form.reunionHeads) nextErrors.reunionHeads = "Choose the number of registrations.";
    if ((form.donationType === "odaa" || form.donationType === "corpus") && !form.remarks.trim()) nextErrors.remarks = "Please add the requested details.";
    if (!form.amount || donationAmount <= 0) nextErrors.amount = "Enter a valid donation amount.";
    if (show80GOptions && !form.requires80G) nextErrors.requires80G = "Please choose whether you need a Section 80G receipt.";
    if (!form.pan.trim()) nextErrors.pan = "Enter your PAN number.";
    if (form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan.trim().toUpperCase())) {
      nextErrors.pan = "Enter a valid PAN number.";
    }
    if (!form.receiptPreference) nextErrors.receiptPreference = "Choose a receipt delivery preference.";
    if (form.receiptPreference === "hardcopy") {
      if (!form.address.trim()) nextErrors.address = "Enter your postal address.";
      if (!form.city.trim()) nextErrors.city = "Enter your city.";
      if (!form.state.trim()) nextErrors.state = "Enter your state.";
      if (!/^\d{6}$/.test(form.pincode.trim())) nextErrors.pincode = "Enter a valid 6-digit PIN code.";
      if (!form.country.trim()) nextErrors.country = "Enter your country.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    // Nothing is sent or charged yet. Connect the approved IISc donor and payment flow here.
    setReady(true);
  };

  const goToSlide = (direction) => {
    setSlideIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <main className="donor-page">
      <aside className="promo-panel" aria-label="IISc giving highlights">
        {slides.map((slide, index) => (
          <div
            className={`promo-slide ${index === slideIndex ? "active" : ""}`}
            key={slide.image}
            style={{ backgroundImage: `url("${slide.image}")` }}
            aria-hidden={index !== slideIndex}
          >
            <div className="promo-shade" />
            <div className="promo-copy">
              <span className="promo-kicker">INDIAN INSTITUTE OF SCIENCE</span>
              <h2>{slide.title}</h2>
              <p>{slide.caption}</p>
            </div>
          </div>
        ))}
        <div className="promo-controls">
          <button type="button" onClick={() => goToSlide(-1)} aria-label="Previous image"><ChevronLeft size={17} /></button>
          <div className="promo-dots" aria-label={`Slide ${slideIndex + 1} of ${slides.length}`}>
            {slides.map((slide, index) => (
              <button key={slide.image} type="button" className={index === slideIndex ? "active" : ""} onClick={() => setSlideIndex(index)} aria-label={`Show image ${index + 1}`} />
            ))}
          </div>
          <button type="button" onClick={() => goToSlide(1)} aria-label="Next image"><ChevronRight size={17} /></button>
        </div>
        <a className="promo-project-link" href="https://odaa.iisc.ac.in/ongoing-initiatives/" target="_blank" rel="noreferrer">
          Explore ODAA projects <ArrowUpRight size={15} />
        </a>
      </aside>

      <section className="donor-main">
        <form className="donor-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <img
              className="giving-page-logo"
              src="/logo%201.png"
              alt="Indian Institute of Science"
            />
          </div>

          <div className="form-columns">
<section className="form-section">
<header className="step-head"><span>1</span><div><h2>Your gift</h2><p>Choose where and how much to give.</p></div></header>
<div className="field donation-type-field">
                <span className="field-label">Donation category <b>*</b></span>
                <div className="category-options" role="radiogroup" aria-label="Donation category">
                  <label className={form.donationType === "odaa" ? "selected" : ""}>
                    <input type="radio" name="donationType" value="odaa" checked={form.donationType === "odaa"} onChange={() => update("donationType", "odaa")} />
                    <HeartHandshake size={17} /><span><strong>Donation to ODAA Projects</strong><small>Support a specific initiative</small></span>
                  </label>
                  <label className={form.donationType === "reunion" ? "selected" : ""}>
                    <input type="radio" name="donationType" value="reunion" checked={form.donationType === "reunion"} onChange={() => update("donationType", "reunion")} />
                    <GraduationCap size={17} /><span><strong>Alumni Reunion 2026</strong><small>Contribute towards the reunion</small></span>
                  </label>
                  <label className={form.donationType === "corpus" ? "selected" : ""}>
                    <input type="radio" name="donationType" value="corpus" checked={form.donationType === "corpus"} onChange={() => update("donationType", "corpus")} />
                    <Landmark size={17} /><span><strong>Donation to Institute Corpus</strong><small>Support the Institute's corpus</small></span>
                  </label>
                </div>
                {errors.donationType && <small className="field-error">{errors.donationType}</small>}
              </div>

              {form.donationType === "odaa" && <>
                <label className="field conditional-donation-field"><span>Project you wish to support <b>*</b></span>
                  <select value={form.project} onChange={(e) => update("project", e.target.value)}><option value="">-- Select Project --</option>{projectOptions.map((project) => <option key={project} value={project}>{project}</option>)}</select>
                  {errors.project && <small className="field-error">{errors.project}</small>}
                </label>
                <div className="field amount-field">
                  <span>Donation amount <b>*</b></span>
                  <div className="amount-presets" role="group" aria-label="Suggested donation amounts">
                    {[1000, 5000, 10000, 25000, 50000].map((amount) => (
                      <button key={amount} type="button" className={`amount-preset ${Number(form.amount) === amount ? "selected" : ""}`} aria-pressed={Number(form.amount) === amount} onClick={() => update("amount", String(amount))}>
                        ₹{amount.toLocaleString("en-IN")}
                      </button>
                    ))}
                  <div className="amount-input-wrap"><IndianRupee size={17} /><input aria-label="Other amount" type="number" min="1" step="1" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="Other" /></div>
                  </div>
                  {show80GOptions && <p className="note">✓ You can request a Section 80G receipt for this amount.</p>}
                  {errors.amount && <small className="field-error">{errors.amount}</small>}
                </div>
              </>}

              {form.donationType === "reunion" && <>
                <div className="reunion-rate">Registration per head: <strong>INR 2,000</strong> <span>(inclusive of 18% GST)</span></div>
                <div className="field">
                  <span>Number of registrations <b>*</b></span>
                  <div className="stepper">
                    <button type="button" aria-label="Remove one registration" disabled={!form.reunionHeads} onClick={() => setHeads(Number(form.reunionHeads) - 1)}>−</button>
                    <output aria-live="polite">{form.reunionHeads || 0}</output>
                    <button type="button" aria-label="Add one registration" disabled={Number(form.reunionHeads) >= 10} onClick={() => setHeads(Number(form.reunionHeads) + 1)}>+</button>
                  </div>
                  {errors.reunionHeads && <small className="field-error">{errors.reunionHeads}</small>}
                </div>
                <div className="field amount-field"><span>Total contribution <b>*</b></span><div className="amount-input-wrap"><IndianRupee size={17} /><input type="text" value={form.amount ? Number(form.amount).toLocaleString("en-IN") : ""} placeholder="Calculated from registrations" readOnly /><small>INR</small></div>{errors.amount && <small className="field-error">{errors.amount}</small>}</div>
              </>}

              {form.donationType === "corpus" && <>
                <div className="field amount-field">
                  <span>Donation amount <b>*</b></span>
                  <div className="amount-presets" role="group" aria-label="Suggested donation amounts">
                    {[1000, 5000, 10000, 25000, 50000].map((amount) => (
                      <button key={amount} type="button" className={`amount-preset ${Number(form.amount) === amount ? "selected" : ""}`} aria-pressed={Number(form.amount) === amount} onClick={() => update("amount", String(amount))}>
                        ₹{amount.toLocaleString("en-IN")}
                      </button>
                    ))}
                  <div className="amount-input-wrap"><IndianRupee size={17} /><input aria-label="Other amount" type="number" min="1" step="1" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="Other" /></div>
                  </div>
                  {show80GOptions && <p className="note">✓ You can request a Section 80G receipt for this amount.</p>}
                  {errors.amount && <small className="field-error">{errors.amount}</small>}
                </div>
              </>}

              {(form.donationType === "odaa" || form.donationType === "corpus") && <div className="contribution-amount-notes">
                <p>Donations under INR 1,000 will be acknowledged by email; no formal receipt will be issued.</p>
                {form.donationType === "odaa" && <p>For projects not listed, please write to <a href="mailto:office.odaa@iisc.ac.in"><strong>office.odaa@iisc.ac.in</strong></a>.</p>}
              </div>}

              <label className="field remarks-field"><span>Notes / remarks {form.donationType === "odaa" || form.donationType === "corpus" ? <b>*</b> : null}</span><textarea value={form.remarks} onChange={(e) => update("remarks", e.target.value)} placeholder={form.donationType === "odaa" ? "Add details about the project or purpose of your gift" : form.donationType === "reunion" ? "Add any registration or reunion-related notes" : "Add any designation or instructions for your contribution"} rows={2} />{errors.remarks && <small className="field-error">{errors.remarks}</small>}</label>
              {form.donationType === "odaa" && <div className="remarks-guidance"><p className="required-remark">* Please include project-specific details in the Notes / remarks field.</p></div>}
              {form.donationType === "corpus" && <div className="remarks-guidance"><p className="required-remark">* Include any designation or contribution details in the Notes / remarks field.</p></div>}
</section>
<section className="form-section">
<header className="step-head"><span>2</span><div><h2>About you</h2><p>Tell us a little about yourself.</p></div></header>
<label className="field"><span>Full name <b>*</b></span><input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter your full name" autoComplete="name" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
              <div className="field-row">
                <label className="field"><span>Email address <b>*</b></span><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="name@example.com" autoComplete="email" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
                <label className="field"><span>Mobile number <b>*</b></span><input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile number" maxLength={10} autoComplete="tel" />{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
              </div>
              <div className="inline-question"><span>Are you an alumnus of IISc?</span><div className="radio-options"><label><input type="radio" name="isAlumni" checked={form.isAlumni === "yes"} onChange={() => update("isAlumni", "yes")} /> Yes</label><label><input type="radio" name="isAlumni" checked={form.isAlumni === "no"} onChange={() => update("isAlumni", "no")} /> No</label></div></div>
              {form.isAlumni === "yes" && <div className="field-row alumni-fields"><label className="field"><span>Department</span><select value={form.department} onChange={(e) => update("department", e.target.value)}><option value="">-- Select Department --</option>{departmentOptions.map((department) => <option key={department} value={department}>{department}</option>)}</select></label><label className="field"><span>Year of graduation</span><select value={form.graduationYear} onChange={(e) => update("graduationYear", e.target.value)}><option value="">-- Select Year --</option>{graduationYears.map((year) => <option key={year} value={String(year)}>{year}</option>)}</select></label></div>}
              <label className="anonymous-option">
                <input
                  type="checkbox"
                  checked={form.donateAnonymously}
                  onChange={(e) => update("donateAnonymously", e.target.checked)}
                />
                <span>Donate Anonymously</span>
              </label>
              </section>
<section className="form-section">
<header className="step-head"><span>3</span><div><h2>Receipt</h2><p>Tax details and delivery.</p></div></header>
<label className="field pan-field"><span>PAN number <b>*</b></span><input value={form.pan} onChange={(e) => update("pan", e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength={10} autoCapitalize="characters" autoComplete="off" />{errors.pan && <small className="field-error">{errors.pan}</small>}<small className="field-hint">PAN details are mandatory, irrespective of receipt preference.</small></label>

              {show80GOptions && <>
                <div className="inline-question receipt-question">
                  <span>Would you like a Section 80G receipt?</span>
                  <div className="radio-options">
                    <label><input type="radio" name="requires80G" checked={form.requires80G === "yes"} onChange={() => update("requires80G", "yes")} /> Yes</label>
                    <label><input type="radio" name="requires80G" checked={form.requires80G === "no"} onChange={() => update("requires80G", "no")} /> No</label>
                  </div>
                </div>
                {errors.requires80G && <small className="field-error">{errors.requires80G}</small>}
              </>}

              <div className="receipt-preferences receipt-preferences-inline">
                <div className="inline-question receipt-delivery-question">
                  <span>How would you prefer to receive your receipt? <b>*</b></span>
                  <div className="radio-options">
                    <label><input type="radio" name="receiptPreference" checked={form.receiptPreference === "softcopy"} onChange={() => update("receiptPreference", "softcopy")} /> Softcopy (Email)</label>
                    <label><input type="radio" name="receiptPreference" checked={form.receiptPreference === "hardcopy"} onChange={() => update("receiptPreference", "hardcopy")} /> Hardcopy (Postal delivery)</label>
                  </div>
                </div>
                {errors.receiptPreference && <small className="field-error">{errors.receiptPreference}</small>}
                {form.receiptPreference === "hardcopy" && <div className="address-block">
<label className="field"><span>Address line 1 <b>*</b></span><input value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="House / Flat No., Street" autoComplete="address-line1" />{errors.address && <small className="field-error">{errors.address}</small>}</label>
                  <label className="field"><span>Address line 2</span><input value={form.addressLine2} onChange={(e) => update("addressLine2", e.target.value)} placeholder="Area, locality, landmark" autoComplete="address-line2" /></label>
                  <div className="field-row">
                    <label className="field"><span>City <b>*</b></span><input value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="City" autoComplete="address-level2" />{errors.city && <small className="field-error">{errors.city}</small>}</label>
                    <label className="field"><span>PIN code <b>*</b></span><input value={form.pincode} onChange={(e) => update("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="6-digit PIN" inputMode="numeric" autoComplete="postal-code" />{errors.pincode && <small className="field-error">{errors.pincode}</small>}</label>
                  </div>
                  <div className="field-row">
                    <label className="field"><span>State <b>*</b></span><input value={form.state} onChange={(e) => update("state", e.target.value)} placeholder="State" autoComplete="address-level1" />{errors.state && <small className="field-error">{errors.state}</small>}</label>
                    <label className="field"><span>Country <b>*</b></span><input value={form.country} onChange={(e) => update("country", e.target.value)} placeholder="Country" autoComplete="country-name" />{errors.country && <small className="field-error">{errors.country}</small>}</label>
                  </div>
                  </div>}
              </div>
</section>
          </div>

          {ready && <div className="summary" role="status"><strong>Your details are complete</strong><p>{form.name}, ₹{donationAmount.toLocaleString("en-IN")}, {form.donationType === "odaa" ? form.project : form.donationType === "reunion" ? "Alumni Reunion 2026" : "Institute Corpus"}. Online payment isn’t connected yet, so nothing has been sent or charged.</p></div>}

          <div className="form-bottom">
            <p>For assistance, contact <a href="mailto:office.odaa@iisc.ac.in">office.odaa@iisc.ac.in</a>.</p>
            <button className="submit-button" type="submit"><HeartHandshake size={18} /> {donationAmount > 0 ? `Donate ₹${donationAmount.toLocaleString("en-IN")}` : "Donate"}</button>
          </div>
        </form>
      </section>
    </main>
  );
}
