import React, { useState } from "react";

function Cv() {
  const [name, setName] = useState("Your Name Here");
  const [title, setTitle] = useState("Your Occupation");
  const [address, setAddress] = useState("Your Address Here");
  const [location, setLocation] = useState("📍 Your City Here");
  const [phone, setPhone] = useState("☎ +1 (555)-5555-5555");
  const [email, setEmail] = useState("Your Email Address Here");
  const [company, setCompany] = useState("Company Name Here");
  const [time, setTime] = useState("xxxx - xxxx");
  const [companyLocation, setCompanyLocation] = useState(
    "Company Location Here",
  );
  const [jobDescription, setJobDescription] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur eu fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras sodales consequat dui, id porttitor nisi ultricies a. Vivamus pretium cursus mattis. Cras interdum urna in tortor efficitur, eu posuere ex accumsan.",
  );
  const [school, setSchool] = useState("School Name Here");
  const [schoolTime, setSchoolTime] = useState("xxxx - xxxx");
  const [schoolLocation, setSchoolLocation] = useState("School Location Here");
  const [schoolDescription, setSchoolDescription] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur eu fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras sodales consequat dui, id porttitor nisi ultricies a. Vivamus pretium cursus mattis.",
  );
  const [skills, setSkills] = useState("Special Skills Here");

  return (
    <>
      <div class="projectWrapper">
        <div class="inputs">
          <div class="personalWrapper">
            <h1>Personal Information</h1>
            Name:{" "}
            <input value={name} onChange={(e) => setName(e.target.value)} />
            Title:{" "}
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            Address:{" "}
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            Location:{" "}
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            Phone Number:{" "}
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
            Email Address:{" "}
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div class="professionalWrapper">
            <h1>Professional Experience</h1>
            Company:{" "}
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            Time:{" "}
            <input value={time} onChange={(e) => setTime(e.target.value)} />
            Location:{" "}
            <input
              value={companyLocation}
              onChange={(e) => setCompanyLocation(e.target.value)}
            />
            Job Description:
            <textarea
              class="jobDescInput"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
          <div class="educationWrapper">
            <h1>Education</h1>
            School:
            <input value={school} onChange={(e) => setSchool(e.target.value)} />
            Time:
            <input
              value={schoolTime}
              onChange={(e) => setSchoolTime(e.target.value)}
            />
            Location:
            <input
              value={schoolLocation}
              onChange={(e) => setSchoolLocation(e.target.value)}
            />
            Description:
            <textarea
              class="schoolDescInput"
              value={schoolDescription}
              onChange={(e) => setSchoolDescription(e.target.value)}
            />
          </div>
          <div class="skillsWrapper">
            <h1>Skills</h1>
            Skills:
            <input value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
        </div>
        <div class="cv">
          <header>
            <h1>{name || "Your Name Here"}</h1>
            <div class="employeeInfo">
              <p>{title || "Your Occupation"}</p>
              <p>{address || "Your Address Here"}</p>
              <p>{location || "📍 Your City Here"}</p>
              <p>{phone || "☎ +1 (555)-5555-5555"}</p>
              <p>{email || "Your Email Address Here"}</p>
            </div>
          </header>
          <div class="cvExperience">
            <h1>EXPERIENCE</h1>
            <div class="position">
              <div class="positionInfo">
                <p class="positionName">{company || "Company Name Here"}</p>
                <p class="positionTime">{time || "xxxx - xxxx"}</p>
              </div>
              <p class="positionLocation">
                {companyLocation || "Company Location Here"}
              </p>
              <p class="positionDescription">
                {" "}
                {jobDescription ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur eu fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras sodales consequat dui, id porttitor nisi ultricies a. Vivamus pretium cursus mattis. Cras interdum urna in tortor efficitur, eu posuere ex accumsan."}
              </p>
            </div>
          </div>
          <div class="cvEducation">
            <h1>EDUCATION</h1>
            <div class="education">
              <div class="educationInfo">
                <p class="schoolName">{school || "School Name Here"}</p>
                <p class="schoolTime">{schoolTime || "xxxx - xxxx"}</p>
              </div>
              <p class="schoolLocation">
                {schoolLocation || "Set School Location Here"}
              </p>
              <p class="schoolDescription">
                {schoolDescription ||
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur eu fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras sodales consequat dui, id porttitor nisi ultricies a. Vivamus pretium cursus mattis."}
              </p>
            </div>
          </div>
          <div class="cvSkills">
            <p class="skills">
              <h1>Skills</h1>
              <p>{skills || "Special Skills Here"}</p>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export { Cv };
