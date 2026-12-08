import {
  // existing icons...
} from "lucide-react";
import {
  IndianRupee,
  // keep all your existing icons here
} from "lucide-react";
import { useState } from "react";
import {
  GraduationCap, HeartHandshake, Mail, ArrowRight, ArrowLeft,
  Check, Building2, UserRound, ShieldCheck, Sparkles, Landmark,
  BookOpen, BriefcaseBusiness, Users, Receipt, FileCheck, Heart
} from "lucide-react";
import "./App.css";

const relationships = [
  { id: "alumni", title: "IISc Alumnus", description: "I studied at IISc.", icon: GraduationCap },
  { id: "faculty", title: "Faculty / Staff", description: "I work at IISc.", icon: BriefcaseBusiness },
  { id: "student", title: "Current Student", description: "I study at IISc.", icon: BookOpen },
  { id: "organisation", title: "Organisation", description: "I represent an organisation.", icon: Building2 },
  { id: "family", title: "Family / Associate", description: "I am connected to IISc.", icon: Users },
  { id: "other", title: "Other Supporter", description: "I wish to support IISc.", icon: HeartHandshake },
];

const categories = [
  {
    id: "odaa",
    title: "Donation to ODAA Projects",
    description: "Support projects and initiatives at IISc.",
    icon: HeartHandshake,
  },
  {
    id: "reunion",
    title: "Alumni Reunion 2026",
    description: "Contribute towards the alumni reunion.",
    icon: Users,
  },
  {
    id: "corpus",
    title: "Donation to Institute Corpus",
    description: "Support the institute's corpus.",
    icon: Landmark,
  },
];

const projects = [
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

const amounts = ["1000", "2500", "5000", "10000", "25000", "50000"];

const steps = [
  { title: "About You", subtitle: "Your personal details" },
  { title: "Choose Your Cause", subtitle: "Select a project" },
  { title: "Your Contribution", subtitle: "Choose an amount" },
  { title: "Tax & Receipt", subtitle: "Receipt preferences" },
  { title: "Review", subtitle: "Confirm your information" },
];

const initialForm = {
  relationship: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  graduationYear: "",
  organisationName: "",
  donationType: "",
  project: "",
  amount: "5000",
  customAmount: "",
  requires80G: "",
  pan: "",
  remarks: "",
};

export default function App() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [reviewed, setReviewed] = useState(false);

  const update = (key, value) => {
    setForm(previous => ({ ...previous, [key]: value }));
    setError("");
    setReviewed(false);
  };

  const isAlumni = form.relationship === "alumni";
  const isOrganisation = form.relationship === "organisation";
  const isODAA = form.donationType === "odaa";
  const isCustom = form.amount === "custom";

  const finalAmount = isCustom
    ? Number(form.customAmount)
    : Number(form.amount);

  const next = () => {
    let message = "";

    if (step === 1) {
      if (!form.relationship)
        message = "Please select your relationship with IISc.";
      else if (!form.name.trim())
        message = "Please enter your full name.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        message = "Please enter a valid email address.";
      else if (!/^\d{10}$/.test(form.phone))
        message = "Please enter a valid 10-digit mobile number.";
      else if (isAlumni && (!form.department.trim() || !form.graduationYear))
        message = "Please complete your alumni information.";
      else if (
        isAlumni &&
        (!/^\d{4}$/.test(form.graduationYear) ||
          Number(form.graduationYear) > new Date().getFullYear() ||
          Number(form.graduationYear) < 1900)
      )
        message = "Please enter a valid graduation year.";
      else if (isOrganisation && !form.organisationName.trim())
        message = "Please enter your organisation name.";
    }

    if (step === 2) {
      if (!form.donationType)
        message = "Please select a donation category.";
      else if (isODAA && !form.project)
        message = "Please select an IISc project.";
    }

    if (step === 3) {
      if (!Number.isFinite(finalAmount) || finalAmount <= 0)
        message = "Please enter a valid donation amount.";
    }

    if (step === 4) {
      if (!form.requires80G)
        message = "Please select your receipt preference.";
      else if (
        form.requires80G === "yes" &&
        !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan.trim().toUpperCase())
      )
        message = "Please enter a valid PAN number.";
    }

    if (message) {
      setError(message);
      return;
    }

    setError("");
    setStep(previous => Math.min(previous + 1, 5));
  };

  const back = () => {
    setError("");
    setStep(previous => Math.max(previous - 1, 1));
  };

  const selectedCategory = categories.find(
    item => item.id === form.donationType
  );

  const firstName = form.name.trim().split(" ")[0];

  const editStep = number => {
    setStep(number);
    setError("");
    setReviewed(false);
  };

  return (
    <main className="page-shell">
      <div className="donation-app">

        {/* LEFT SIDEBAR */}

        <aside className="sidebar">
          <div>
            <div className="brand">
              <div className="brand-icon">
                <Landmark size={24} />
              </div>
              <div>
                <h2>IISc Giving</h2>
                <span>INDIAN INSTITUTE OF SCIENCE</span>
              </div>
            </div>

            <div className="sidebar-intro">
              <span className="eyebrow">YOUR GIVING JOURNEY</span>
              <h1>Make a difference. Shape the future.</h1>
              <p>
                Your contribution helps support research,
                education and meaningful initiatives at IISc.
              </p>
            </div>

            <div className="sidebar-steps">
              {steps.map((item, index) => {
                const number = index + 1;
                const active = step === number;
                const completed = step > number;

                return (
                  <div
                    key={item.title}
                    className={`sidebar-step ${active ? "active" : ""} ${completed ? "completed" : ""}`}
                  >
                    <div className="step-number">
                      {completed ? <Check size={15} /> : `0${number}`}
                    </div>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          
          <div className="sidebar-footer">
            <div className="support-card-heading">
              <div className="support-icon">
                <Mail size={17} />
              </div>
              <div>
                <strong>Need assistance?</strong>
                <p>We're here to help.</p>
              </div>
            </div>

            <div className="support-contact-item">
              <strong>Email support</strong>
              <p>Contact the IISc giving team for assistance.</p>
              <a href="mailto:office.odaa@iisc.ac.in">
                office.odaa@iisc.ac.in
              </a>
            </div>

            <div className="support-copyright">
              © Indian Institute of Science
            </div>
          </div>

        </aside>

        {/* MAIN CONTENT */}

        <section className="content-panel">

          <div className="content-top">
            <div className="progress-heading">
              <span>STEP 0{step} / 05</span>
              <span>{Math.round(step / 5 * 100)}% COMPLETE</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${step / 5 * 100}%` }}
              />
            </div>
          </div>

          <div className="question-container" key={step}>

            {/* STEP 1: ABOUT YOU */}

            {step === 1 && (
              <>
                <div className="question-icon">
                  <UserRound size={25} />
                </div>
                <span className="eyebrow">STEP 01 · ABOUT YOU</span>
                <h1>Let's get to know you.</h1>
                <p className="question-description">
                  Tell us how you're connected to IISc and
                  share a few details about yourself.
                </p>

                <h3 className="section-heading">
                  How are you connected to IISc?
                </h3>

                <div className="option-grid relationship-grid">
                  {relationships.map(item => {
                    const Icon = item.icon;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`option-card ${form.relationship === item.id ? "selected" : ""}`}
                        onClick={() => update("relationship", item.id)}
                      >
                        <div className="option-icon">
                          <Icon size={22} />
                        </div>
                        <div className="option-radio">
                          {form.relationship === item.id && <Check size={12} />}
                        </div>
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="form-fields personal-fields">
                  <h3 className="section-heading">
                    Your personal information
                  </h3>

                  <div className="field">
                    <label>Full name <span>*</span></label>
                    <input
                      value={form.name}
                      onChange={e => update("name", e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>

                  {isOrganisation && (
                    <div className="field">
                      <label>Organisation name <span>*</span></label>
                      <input
                        value={form.organisationName}
                        onChange={e => update("organisationName", e.target.value)}
                        placeholder="Enter organisation name"
                      />
                    </div>
                  )}

                  <div className="form-grid">
                    <div className="field">
                      <label>Email address <span>*</span></label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => update("email", e.target.value)}
                        placeholder="name@example.com"
                      />
                    </div>

                    <div className="field">
                      <label>Mobile number <span>*</span></label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={form.phone}
                        onChange={e =>
                          update("phone", e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>

                  {isAlumni && (
                    <div className="conditional-panel">
                      <div className="conditional-heading">
                        <GraduationCap size={20} />
                        <div>
                          <strong>Alumni information</strong>
                          <span>Tell us about your time at IISc.</span>
                        </div>
                      </div>

                      <div className="form-grid">
                        <div className="field">
                          <label>Department / Centre <span>*</span></label>
                          <input
                            value={form.department}
                            onChange={e => update("department", e.target.value)}
                            placeholder="Your department"
                          />
                        </div>

                        <div className="field">
                          <label>Graduation year <span>*</span></label>
                          <input
                            type="number"
                            min="1900"
                            max={new Date().getFullYear()}
                            value={form.graduationYear}
                            onChange={e => update("graduationYear", e.target.value)}
                            placeholder="e.g. 2022"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* STEP 2: CHOOSE YOUR CAUSE */}

            {step === 2 && (
              <>
                <div className="question-icon">
                  <HeartHandshake size={25} />
                </div>
                <span className="eyebrow">STEP 02 · CHOOSE YOUR CAUSE</span>
                <h1>What would you like to support?</h1>
                <p className="question-description">
                  Select a donation category and choose a specific
                  project where applicable.
                </p>

                <h3 className="section-heading">
                  Select donation category
                </h3>

                <div className="donation-grid">
                  {categories.map(item => {
                    const Icon = item.icon;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`donation-card ${form.donationType === item.id ? "selected" : ""}`}
                        onClick={() => {
                          setForm(previous => ({
                            ...previous,
                            donationType: item.id,
                            project: item.id === "odaa" ? previous.project : "",
                          }));
                          setError("");
                          setReviewed(false);
                        }}
                      >
                        <div className="option-icon">
                          <Icon size={23} />
                        </div>

                        <div className="option-radio">
                          {form.donationType === item.id && <Check size={12} />}
                        </div>

                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </button>
                    );
                  })}
                </div>

                {isODAA && (
                  <div className="field project-field">
                    <label>Select your project <span>*</span></label>
                    <select
                      value={form.project}
                      onChange={e => update("project", e.target.value)}
                    >
                      <option value="">-- Select Project --</option>
                      {projects.map(project => (
                        <option key={project} value={project}>
                          {project}
                        </option>
                      ))}
                    </select>
                    <span className="field-hint">
                      Choose one of the available IISc projects.
                    </span>
                  </div>
                )}

                {form.donationType && !isODAA && (
                  <div className="selection-confirmation">
                    <Check size={17} />
                    <div>
                      <strong>Category selected</strong>
                      <span>
                        No additional project selection is required.
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* STEP 3: CONTRIBUTION AMOUNT */}

            {step === 3 && (
              <>
                <div className="question-icon">
                  <IndianRupee size={25} />
                </div>
                <span className="eyebrow">STEP 03 · YOUR CONTRIBUTION</span>
                <h1>Every contribution matters.</h1>
                <p className="question-description">
                  Choose how much you would like to contribute.
                  Every contribution supports the cause you selected.
                </p>

                <div className="selected-cause">
                  <span>YOUR SELECTED CAUSE</span>
                  <strong>{selectedCategory?.title}</strong>
                  {isODAA && <small>{form.project}</small>}
                </div>

                <h3 className="section-heading">
                  Select your contribution amount
                </h3>

                <div className="amount-grid">
                  {amounts.map(amount => (
                    <button
                      type="button"
                      key={amount}
                      className={`amount-card ${form.amount === amount ? "selected" : ""}`}
                      onClick={() => {
                        update("amount", amount);
                        update("customAmount", "");
                      }}
                    >
                      ₹{Number(amount).toLocaleString("en-IN")}
                      {form.amount === amount && <Check size={14} />}
                    </button>
                  ))}
                </div>

                <div className="field custom-amount">
                  <label>Or enter a custom amount (INR)</label>
                  <div className="currency-input">
                    <span>₹</span>
                    <input
                      type="number"
                      min="1"
                      value={form.customAmount}
                      onChange={e => {
                        update("customAmount", e.target.value);
                        update("amount", "custom");
                      }}
                      placeholder="Enter your amount"
                    />
                  </div>
                </div>

                <div className="contribution-summary">
                  <span>Your contribution</span>
                  <strong>
                    ₹{(Number.isFinite(finalAmount) ? finalAmount : 0).toLocaleString("en-IN")}
                  </strong>
                </div>
              </>
            )}

            {/* STEP 4: TAX AND RECEIPT */}

            {step === 4 && (
              <>
                <div className="question-icon">
                  <Receipt size={25} />
                </div>
                <span className="eyebrow">STEP 04 · TAX & RECEIPT</span>
                <h1>Would you like an 80G receipt?</h1>
                <p className="question-description">
                  Select your receipt preference. IISc will determine
                  the applicable documentation requirements.
                </p>

                <div className="option-grid">
                  <button
                    type="button"
                    className={`option-card ${form.requires80G === "yes" ? "selected" : ""}`}
                    onClick={() => update("requires80G", "yes")}
                  >
                    <div className="option-icon"><FileCheck size={22} /></div>
                    <div className="option-radio">
                      {form.requires80G === "yes" && <Check size={12} />}
                    </div>
                    <strong>Yes, I need a receipt</strong>
                    <span>I would like to provide the applicable tax details.</span>
                  </button>

                  <button
                    type="button"
                    className={`option-card ${form.requires80G === "no" ? "selected" : ""}`}
                    onClick={() => {
                      setForm(previous => ({
                        ...previous,
                        requires80G: "no",
                        pan: "",
                      }));
                      setError("");
                    }}
                  >
                    <div className="option-icon"><Heart size={22} /></div>
                    <div className="option-radio">
                      {form.requires80G === "no" && <Check size={12} />}
                    </div>
                    <strong>No, thank you</strong>
                    <span>I don't require an 80G receipt.</span>
                  </button>
                </div>

                {form.requires80G === "yes" && (
                  <div className="conditional-panel">
                    <div className="conditional-heading">
                      <ShieldCheck size={20} />
                      <div>
                        <strong>PAN information</strong>
                        <span>Enter the applicable PAN details.</span>
                      </div>
                    </div>

                    <div className="field">
                      <label>PAN number <span>*</span></label>
                      <input
                        maxLength={10}
                        value={form.pan}
                        onChange={e =>
                          update("pan", e.target.value.toUpperCase())
                        }
                        placeholder="ABCDE1234F"
                      />
                      <span className="field-hint">
                        Format: 5 letters, 4 digits, 1 letter.
                      </span>
                    </div>
                  </div>
                )}

                <div className="helper-note">
                  <ShieldCheck size={17} />
                  Please verify receipt eligibility and requirements with IISc.
                </div>
              </>
            )}

            {/* STEP 5: REVIEW */}

            {step === 5 && (
              <>
                <div className="question-icon">
                  <Sparkles size={25} />
                </div>
                <span className="eyebrow">STEP 05 · FINAL REVIEW</span>
                <h1>Looking good, {firstName || "there"}.</h1>
                <p className="question-description">
                  Review all your information before proceeding.
                </p>

                <div className="review-card">

                  <div className="review-heading">
                    <strong>Personal information</strong>
                    <button onClick={() => editStep(1)}>Edit</button>
                  </div>

                  <div className="review-row">
                    <span>Name</span><strong>{form.name}</strong>
                  </div>
                  <div className="review-row">
                    <span>Email</span><strong>{form.email}</strong>
                  </div>
                  <div className="review-row">
                    <span>Mobile</span><strong>{form.phone}</strong>
                  </div>
                  <div className="review-row">
                    <span>Relationship</span>
                    <strong>{relationships.find(r => r.id === form.relationship)?.title}</strong>
                  </div>

                  {isAlumni && (
                    <>
                      <div className="review-row">
                        <span>Department</span><strong>{form.department}</strong>
                      </div>
                      <div className="review-row">
                        <span>Graduation year</span><strong>{form.graduationYear}</strong>
                      </div>
                    </>
                  )}

                  {isOrganisation && (
                    <div className="review-row">
                      <span>Organisation</span><strong>{form.organisationName}</strong>
                    </div>
                  )}

                  <div className="review-heading">
                    <strong>Donation information</strong>
                    <button onClick={() => editStep(2)}>Edit</button>
                  </div>

                  <div className="review-row">
                    <span>Category</span><strong>{selectedCategory?.title}</strong>
                  </div>

                  {isODAA && (
                    <div className="review-row">
                      <span>Project</span><strong>{form.project}</strong>
                    </div>
                  )}

                  <div className="review-heading">
                    <strong>Contribution & receipt</strong>
                    <button onClick={() => editStep(3)}>Edit</button>
                  </div>

                  <div className="review-row">
                    <span>Amount</span>
                    <strong>₹{finalAmount.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="review-row">
                    <span>80G receipt</span>
                    <strong>{form.requires80G === "yes" ? "Requested" : "Not required"}</strong>
                  </div>

                  {form.requires80G === "yes" && (
                    <div className="review-row">
                      <span>PAN</span><strong>{form.pan}</strong>
                    </div>
                  )}

                  {form.remarks && (
                    <div className="review-row">
                      <span>Remarks</span><strong>{form.remarks}</strong>
                    </div>
                  )}

                  <div className="review-total">
                    <span>Total contribution</span>
                    <strong>₹{finalAmount.toLocaleString("en-IN")}</strong>
                  </div>
                </div>

                <div className="helper-note">
                  <ShieldCheck size={17} />
                  Your details are ready for review. Payment is handled separately by IISc.
                </div>

                {reviewed && (
                  <div className="selection-confirmation">
                    <Check size={18} />
                    <div>
                      <strong>Review completed</strong>
                      <span>
                        This prototype has not submitted your information or initiated payment.
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}

          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <div className="navigation">
            <button
              className="back-button"
              onClick={back}
              disabled={step === 1}
            >
              <ArrowLeft size={17} /> Go back
            </button>

            <button
              className="continue-button"
              onClick={() => {
                if (step === 5) {
                  setReviewed(true);
                } else {
                  next();
                }
              }}
            >
              {step === 5 ? "Confirm review" : "Continue"}
              {step === 5 ? <Check size={17} /> : <ArrowRight size={17} />}
            </button>
          </div>

          <p className="content-footer">
            A simple and secure way to support IISc.
          </p>
        </section>
      </div>
    </main>
  );
}
