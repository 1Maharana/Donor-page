import { useEffect, useState } from "react";
import {
  Landmark, HeartHandshake, Users, GraduationCap, Building2,
  CreditCard, IndianRupee, ArrowUpRight, ChevronLeft, ChevronRight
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
  isAlumni: "yes",
  department: "",
  graduationYear: "",
  donationType: "odaa",
  amount: "",
  project: "Alumni Drives",
  requires80G: "yes",
  pan: "",
  remarks: "",
};

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "donationType" && value !== "odaa" ? { project: "" } : {}),
    }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) nextErrors.phone = "Enter a 10-digit mobile number.";
    if (!form.donationType) nextErrors.donationType = "Choose a donation category.";
    if (form.donationType === "odaa" && !form.project) nextErrors.project = "Choose a project.";
    if (!form.amount || Number(form.amount) <= 0) nextErrors.amount = "Enter a valid donation amount.";
    if (form.requires80G === "yes" && form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan.trim().toUpperCase())) {
      nextErrors.pan = "Enter a valid PAN number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    // This UI does not submit donor data or process payment. Connect the approved IISc API/payment flow here.
    window.alert("Your details are ready. Connect the approved IISc donor and payment integration before accepting live donations.");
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
            <span className="eyebrow">MAKE A CONTRIBUTION</span>
            <h1>Support the future of IISc.</h1>
            <p>Your contribution helps support research, education and meaningful initiatives at IISc.</p>
          </div>

          <div className="form-columns">
            <section className="form-section personal-section">
              <div className="section-heading"><span className="section-icon"><Users size={17} /></span><div><h2>Donor information</h2><p>Tell us a little about yourself.</p></div></div>

              <label className="field"><span>Full name <b>*</b></span><input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter your full name" autoComplete="name" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
              <div className="field-row">
                <label className="field"><span>Email address <b>*</b></span><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="name@example.com" autoComplete="email" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
                <label className="field"><span>Mobile number <b>*</b></span><input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile number" maxLength={10} autoComplete="tel" />{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
              </div>
              <label className="field"><span>Address</span><input value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Enter your address" autoComplete="street-address" /></label>

              <div className="inline-question"><span>Are you an alumnus of IISc?</span><div className="radio-options"><label><input type="radio" name="isAlumni" checked={form.isAlumni === "yes"} onChange={() => update("isAlumni", "yes")} /> Yes</label><label><input type="radio" name="isAlumni" checked={form.isAlumni === "no"} onChange={() => update("isAlumni", "no")} /> No</label></div></div>
              {form.isAlumni === "yes" && <div className="field-row alumni-fields"><label className="field"><span>Department</span><select value={form.department} onChange={(e) => update("department", e.target.value)}><option value="">-- Select Department --</option>{departmentOptions.map((department) => <option key={department} value={department}>{department}</option>)}</select></label><label className="field"><span>Year of graduation</span><select value={form.graduationYear} onChange={(e) => update("graduationYear", e.target.value)}><option value="">-- Select Year --</option>{graduationYears.map((year) => <option key={year} value={String(year)}>{year}</option>)}</select></label></div>}
            </section>

            <section className="form-section contribution-section">
              <div className="section-heading"><span className="section-icon"><HeartHandshake size={18} /></span><div><h2>Your contribution</h2><p>Choose where and how you would like to give.</p></div></div>

              <div className="field donation-type-field"><span className="field-label">Donation category <b>*</b></span>
                <div className="category-options">
                  <label className={form.donationType === "odaa" ? "selected" : ""}><input type="radio" name="donationType" value="odaa" checked={form.donationType === "odaa"} onChange={() => update("donationType", "odaa")} /><HeartHandshake size={15} /><span>Donation to ODAA Projects</span></label>
                  <label className={form.donationType === "reunion" ? "selected" : ""}><input type="radio" name="donationType" value="reunion" checked={form.donationType === "reunion"} onChange={() => update("donationType", "reunion")} /><GraduationCap size={15} /><span>Alumni Reunion 2026</span></label>
                  <label className={form.donationType === "corpus" ? "selected" : ""}><input type="radio" name="donationType" value="corpus" checked={form.donationType === "corpus"} onChange={() => update("donationType", "corpus")} /><Landmark size={15} /><span>Institute Corpus</span></label>
                </div>
                {errors.donationType && <small className="field-error">{errors.donationType}</small>}
              </div>

              {form.donationType === "odaa" && <label className="field"><span>Project you wish to support <b>*</b></span><select value={form.project} onChange={(e) => update("project", e.target.value)}><option value="">Select a project</option>{projectOptions.map((project) => <option key={project} value={project}>{project}</option>)}</select>{errors.project && <small className="field-error">{errors.project}</small>}</label>}

              <label className="field amount-field"><span>Donation amount <b>*</b></span><div className="amount-input-wrap"><IndianRupee size={17} /><input type="number" min="1" step="1" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="Enter amount in INR" /> <small>INR</small></div>{errors.amount && <small className="field-error">{errors.amount}</small>}</label>

              <div className="inline-question receipt-question"><span>Would you like to obtain a Section 80G receipt?</span><div className="radio-options"><label><input type="radio" name="requires80G" checked={form.requires80G === "yes"} onChange={() => update("requires80G", "yes")} /> Yes</label><label><input type="radio" name="requires80G" checked={form.requires80G === "no"} onChange={() => update("requires80G", "no")} /> No</label></div></div>
              {form.requires80G === "yes" && <label className="field"><span>PAN number</span><input value={form.pan} onChange={(e) => update("pan", e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength={10} />{errors.pan && <small className="field-error">{errors.pan}</small>}</label>}
              <label className="field"><span>Notes / remarks</span><textarea value={form.remarks} onChange={(e) => update("remarks", e.target.value)} placeholder="Add any specific instructions about your contribution" rows={2} /></label>
            </section>
          </div>

          <div className="form-bottom">
            <p>For projects not listed above, please contact <a href="mailto:office.odaa@iisc.ac.in">office.odaa@iisc.ac.in</a>.</p>
            <button className="submit-button" type="submit"><CreditCard size={16} /> Review donation details</button>
            <small className="payment-note">Payment processing is handled through the official IISc payment system.</small>
          </div>
        </form>
      </section>
    </main>
  );
}
