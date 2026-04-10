import React, { useState } from "react";

function Cv() {

  const [name, setName] = useState("Your Name Here");
  const [title, setTitle] = useState("Your Occupation");
  const [address, setAddress] = useState("Your Address Here");
  const [location, setLocation] = useState("📍 Your City Here");
  const [phone, setPhone] = useState("☎ +1 (555)-5555-5555");
  const [email, setEmail] = useState("Your Email Address Here");

  
  return (
    <>
      <div class="projectWrapper">
        <div class="inputs">
          <div class="personalWrapper">
            <h1>Personal Information</h1>
            Name: <input value={name} onChange={e => setName (e.target.value)} />
            Title: <input value={title} onChange={e => setTitle (e.target.value)} />
            Address: <input value={address} onChange={e => setAddress (e.target.value)} />
            Location: <input value={location} onChange={e => setLocation (e.target.value)} />
            Phone Number: <input value={phone} onChange={e => setPhone (e.target.value)} />
            Email Address: <input value={email} onChange={e => setEmail (e.target.value)} />
          </div>
          <div class="professionalWrapper">
            <h1>Professional Experience</h1>
            Company: <input value="position"></input>
            Time: <input value="time"></input>
            Location: <input value="location"></input>
            Job Description: <input value="description"></input>
          </div>
          <div class="educationWrapper">
            <h1>Education</h1>
            School: <input value="school"></input>
            Time: <input value="time"></input>
            Location: <input value="location"></input>
            Description: <input value="description"></input>
          </div>
          <div class="skillsWrapper">
            <h1>Skills</h1>
            Skills: <input value="skill"></input>
          </div>
        </div>
        <div class="cv">
          <header>
            <h1>{name || "Your Name Here"}</h1>
            <div class="employeeInfo">
              <p>{title || "Your Occupation"}</p>
              <p>{address || "Your Address Here"}</p>
              <p>{location ||"📍 Your City Here"}</p>
              <p>{phone ||"☎ +1 (555)-5555-5555"}</p>
              <p>{email || "Your Email Address Here"}</p>
            </div>
          </header>
          <div class="cvExperience">
            <h1>EXPERIENCE</h1>
            <div class="position">
              <div class="positionInfo">
                <p class="positionName">Company Name Here</p>
                <p class="positionTime">Time Here</p>
              </div>
              <p class="positionLocation">Location Here</p>
              <p class="positionDescription">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
                eu fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras
                sodales consequat dui, id porttitor nisi ultricies a. Vivamus
                pretium cursus mattis. Cras interdum urna in tortor efficitur, eu
                posuere ex accumsan. 
              </p>
            </div>
          </div>
          <div class="cvEducation">
            <h1>EDUCATION</h1>
            <div class="education">
              <div class="educationInfo">
                <p class="schoolName">School Name Here</p>
                <p class="schoolTime">Time Here</p>
              </div>
              <p class="schoolLocation">School Location here</p>
              <p class="schoolDescription">
                {" "}
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur eu
                fringilla erat, a ultrices nisl. Nunc nec lectus mauris. Cras sodales
                consequat dui, id porttitor nisi ultricies a. Vivamus pretium cursus
                mattis.
              </p>
            </div>
          </div>
          <div class="cvSkills">
            <p class="skills">
              <h1>Skills</h1>
              <p>Skills Here</p>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export { Cv };
