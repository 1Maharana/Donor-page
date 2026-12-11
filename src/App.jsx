import { useEffect, useState } from "react";
import {
  Landmark, HeartHandshake, Users, GraduationCap, Building2,
  CreditCard, IndianRupee, ArrowUpRight, ChevronLeft, ChevronRight, ArrowDown, ArrowUp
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
  const [showBankDetails, setShowBankDetails] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  // Lock manual page scrolling on the donation form. The BANK control still
  // performs the intentional programmatic scroll to the bank-details section.
  useEffect(() => {
    // Keep both full-screen views fixed. Only the BANK / BACK TO FORM control
    // is allowed to change sections through its programmatic scrollIntoView.
    const preventManualScroll = (event) => {
      event.preventDefault();
    };
    const preventScrollKeys = (event) => {
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      if (scrollKeys.includes(event.key) && !["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(event.target?.tagName)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventManualScroll, { passive: false });
    window.addEventListener("touchmove", preventManualScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys);
    return () => {
      window.removeEventListener("wheel", preventManualScroll);
      window.removeEventListener("touchmove", preventManualScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };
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
    if (show80GOptions && form.requires80G === "yes" && !form.pan.trim()) nextErrors.pan = "Enter your PAN number to request a Section 80G receipt.";
    if (show80GOptions && form.requires80G === "yes" && form.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan.trim().toUpperCase())) {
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

  const navigateToBankDetails = () => {
    setShowBankDetails(true);
    window.setTimeout(() => document.getElementById("bank-details-section")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  };

  const navigateToDonationForm = () => {
    setShowBankDetails(false);
    document.getElementById("donation-form-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="donation-page-stack">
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

      <section className="donor-main" id="donation-form-section">
        <form className="donor-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <img
              className="giving-page-logo"
              src="/logo%201.png"
              alt="Indian Institute of Science"
            />
          </div>

          <div className="form-columns">
            <section className="form-section personal-section">
              <div className="section-heading-centered"><span className="section-icon"><Users size={17} /></span><div><h2>Donor information</h2><p>Tell us a little about yourself.</p></div></div>

              <label className="field"><span>Full name <b>*</b></span><input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Enter your full name" autoComplete="name" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
              <div className="field-row">
                <label className="field"><span>Email address <b>*</b></span><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="name@example.com" autoComplete="email" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
                <label className="field"><span>Mobile number <b>*</b></span><input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="10-digit mobile number" maxLength={10} autoComplete="tel" />{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
              </div>
              <label className="field"><span>Address</span><input value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Enter your address" autoComplete="street-address" /></label>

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
              <label className="field remarks-field"><span>Notes / remarks {form.donationType === "odaa" || form.donationType === "corpus" ? <b>*</b> : null}</span><textarea value={form.remarks} onChange={(e) => update("remarks", e.target.value)} placeholder={form.donationType === "odaa" ? "Add details about the project or purpose of your gift" : form.donationType === "reunion" ? "Add any registration or reunion-related notes" : "Add any designation or instructions for your contribution"} rows={2} />{errors.remarks && <small className="field-error">{errors.remarks}</small>}</label>
              {form.donationType === "odaa" && <div className="remarks-guidance"><p className="required-remark">* Please include project-specific details in the Notes / remarks field.</p></div>}
              {form.donationType === "corpus" && <div className="remarks-guidance"><p className="required-remark">* Include any designation or contribution details in the Notes / remarks field.</p></div>}
            </section>

            <section className="form-section contribution-section">
              <div className="section-heading-centered"><span className="section-icon"><HeartHandshake size={18} /></span><div><h2>Your contribution</h2><p>Choose where and how you would like to give.</p></div></div>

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
                    {[10000, 25000, 50000, 100000].map((amount) => (
                      <button key={amount} type="button" className={`amount-preset ${Number(form.amount) === amount ? "selected" : ""}`} aria-pressed={Number(form.amount) === amount} onClick={() => update("amount", String(amount))}>
                        ₹{amount.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                  <div className="amount-input-wrap"><IndianRupee size={17} /><input type="number" min="1" step="1" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="Or enter a custom amount" /><small>INR</small></div>
                  {errors.amount && <small className="field-error">{errors.amount}</small>}
                </div>
              </>}

              {form.donationType === "reunion" && <>
                <div className="reunion-rate">Registration per head: <strong>INR 2,000</strong> <span>(inclusive of 18% GST)</span></div>
                <label className="field conditional-donation-field"><span>Number of registrations <b>*</b></span>
                  <select value={form.reunionHeads} onChange={(e) => { const heads = e.target.value; const total = heads ? String(Number(heads) * 2000) : ""; setForm((current) => ({ ...current, reunionHeads: heads, amount: total, requires80G: Number(total) >= 10000 ? current.requires80G : "", pan: Number(total) >= 10000 ? current.pan : "" })); setErrors((current) => ({ ...current, reunionHeads: "", requires80G: "", pan: "" })); }}><option value="">-- Select number of registrations --</option>{Array.from({length: 10}, (_, i) => i + 1).map((n) => <option key={n} value={String(n)}>{n} {n === 1 ? "person" : "people"} — ₹{(n * 2000).toLocaleString("en-IN")}</option>)}</select>
                  {errors.reunionHeads && <small className="field-error">{errors.reunionHeads}</small>}
                </label>
                <div className="field amount-field"><span>Total contribution <b>*</b></span><div className="amount-input-wrap"><IndianRupee size={17} /><input type="text" value={form.amount ? Number(form.amount).toLocaleString("en-IN") : ""} placeholder="Calculated from registrations" readOnly /><small>INR</small></div>{errors.amount && <small className="field-error">{errors.amount}</small>}</div>
              </>}

              {form.donationType === "corpus" && <>
                <div className="field amount-field">
                  <span>Donation amount <b>*</b></span>
                  <div className="amount-presets" role="group" aria-label="Suggested donation amounts">
                    {[10000, 25000, 50000, 100000].map((amount) => (
                      <button key={amount} type="button" className={`amount-preset ${Number(form.amount) === amount ? "selected" : ""}`} aria-pressed={Number(form.amount) === amount} onClick={() => update("amount", String(amount))}>
                        ₹{amount.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                  <div className="amount-input-wrap"><IndianRupee size={17} /><input type="number" min="1" step="1" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="Or enter a custom amount" /><small>INR</small></div>
                  {errors.amount && <small className="field-error">{errors.amount}</small>}
                </div>
              </>}

              {(form.donationType === "odaa" || form.donationType === "corpus") && <div className="contribution-amount-notes">
                <p>Donations under INR 1,000 will be acknowledged by email; no formal receipt will be issued.</p>
                {form.donationType === "odaa" && <p>For projects not listed, please write to <a href="mailto:office.odaa@iisc.ac.in"><strong>office.odaa@iisc.ac.in</strong></a>.</p>}
              </div>}

              {show80GOptions && <>
                <div className="inline-question receipt-question">
                  <span>Would you like a Section 80G receipt?</span>
                  <div className="radio-options">
                    <label><input type="radio" name="requires80G" checked={form.requires80G === "yes"} onChange={() => { update("requires80G", "yes"); }} /> Yes</label>
                    <label><input type="radio" name="requires80G" checked={form.requires80G === "no"} onChange={() => { setForm((current) => ({ ...current, requires80G: "no", pan: "" })); setErrors((current) => ({ ...current, requires80G: "", pan: "" })); }} /> No</label>
                  </div>
                </div>
                {errors.requires80G && <small className="field-error">{errors.requires80G}</small>}
                {form.requires80G === "yes" && <label className="field"><span>PAN number <b>*</b></span><input value={form.pan} onChange={(e) => update("pan", e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength={10} />{errors.pan && <small className="field-error">{errors.pan}</small>}</label>}
              </>}
            </section>
          </div>

          <div className="form-bottom">
            <p>For assistance, contact <a href="mailto:office.odaa@iisc.ac.in">office.odaa@iisc.ac.in</a>.</p>
            <button className="submit-button" type="submit"><CreditCard size={16} /> Review donation details</button>
          </div>
        </form>
      </section>
      </main>

      <section className="bank-details-page" id="bank-details-section" aria-label="Bank transfer details">
        <div className="bank-details-content">
          <div className="bank-details-brand">
            <img src="/logo%201.png" alt="Indian Institute of Science" />
          </div>
          <p className="bank-kicker">ALTERNATIVE PAYMENT METHOD</p>
          <h1>Bank transfer details</h1>
          <p className="bank-intro">You can make your contribution directly to the Institute using the bank details below.</p>

          <div className="bank-details-card">
            <div className="bank-card-heading">
              <div><span className="bank-card-eyebrow">IISc · ODAA</span><h2>Account information</h2></div>
              <Landmark size={25} />
            </div>
            <div className="bank-detail-grid">
              {[
                ["Account name", "To be provided by IISc"],
                ["Bank name", "To be provided by IISc"],
                ["Branch", "To be provided by IISc"],
                ["Account number", "To be provided by IISc"],
                ["Account type", "To be provided by IISc"],
                ["IFSC code", "To be provided by IISc"],
                ["SWIFT / BIC code", "If applicable — to be provided by IISc"],
                ["MICR code", "If applicable — to be provided by IISc"],
              ].map(([label, value]) => <div className="bank-detail-item" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="bank-transfer-note">
              <strong>Important</strong>
              <p>Please verify the account details with the IISc ODAA office before initiating a bank transfer. Mention your name and donation purpose in the transfer remarks, and contact the office to confirm the process for sharing your transaction reference.</p>
            </div>
          </div>
          <p className="bank-contact">For assistance, contact <a href="mailto:office.odaa@iisc.ac.in">office.odaa@iisc.ac.in</a>.</p>
        </div>
      </section>

      <button
        type="button"
        className={`bank-navigation-toggle ${showBankDetails ? "back-mode" : ""}`}
        onClick={showBankDetails ? navigateToDonationForm : navigateToBankDetails}
        aria-label={showBankDetails ? "Scroll back to donation form" : "Scroll down to bank details"}
      >
        <span>{showBankDetails ? "BACK TO FORM" : "BANK"}</span>
        {showBankDetails ? <ArrowUp size={22} /> : <ArrowDown size={22} />}
      </button>
    </div>
  );
}
