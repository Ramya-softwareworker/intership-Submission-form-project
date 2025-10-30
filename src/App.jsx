import {React, useState } from 'react';
import './App.css';

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contract, setContract] = useState("");
  const [gender, setGender] = useState("Female");
  const [ subject, setSubject] = useState({
    physics : true,
    computerScience : true,
    chemistry : false,
  })
  const [resume, setResume] = useState("");
  const [url, setUrl] = useState("");
  const [selectionoption, setSelectionOption] = useState("");
  const [about, setAbout] = useState("");

  const handleSubmit = (e) => {
    e . preventDefault();
    console.log(
      firstName,
      lastName,
      email,
      contract,
      gender,
      subject,
      resume,
      url,
      selectionoption,
      about,
);
};
const handleSubjectChange = (sub) =>{
  setSubject((prev) => ({
    ...prev,
    [sub] : !prev[sub],

  }));
};
const handleReset = () => {
  setFirstName("");
  setLastName("");
  setEmail("");
  setContract("");
  setGender("Femail");
  setSubject({
    physics : true,
    computerScience : true,
    chemistry : false,
 });
 setResume("");
 setUrl("");
 setSelectionOption("");
 setAbout("");
};
  return(
    <div ClassName = "App">
      <h1> FORM IN REACT </h1>
      <fieldset>
        <form action = '#' method="get">
          <label for="firstname">
            First Name*
         </label>
         <input 
          type="text"
          name="firstname"
          id="firstname"
          value={firstName}
          onchange={(e) =>
            setFirstName(e.target.value)
          }
          placeholder="Enter First Name"
         />
              <label for="lastname">
            Last Name*
         </label>
         <input 
          type="text"
          name="lastname"
          id="lastname"
          value={lastName}
          onchange={(e) =>
            setLasttName(e.target.value)
          }
          placeholder="Enter last Name"
         />
                <label for="email">Email*</label>
         <input 
          type="text"
          name="email"
          id="email"
          value={email}
          onchange={(e) =>
            setEmail(e.target.value)
          }
          placeholder="Enter email"
         />
                 <label for="tel">Contract*</label>
         <input 
          type="tel"
          name="contact"
          id="contract"
          value={contract}
          onchange={(e) =>
            setContract(e.target.value)
          }
          placeholder="Enter contract"
         />
                 <label for="gender">Gender*</label>
         <input 
          type="radio"
          name="gender"
          id="female"
          value= "female"
          checked={gender === "female"}
          onchange={(e) =>
            setGender(e.target.value)
          }
          />
          female
        <input 
          type="radio"
          name="gender"
          id="male"
          value= "male"
          checked={gender === "male"}
          onchange={(e) =>
            setGender(e.target.value)
          }
          />
          male
          <input 
          type="radio"
          name="gender"
          id="other"
          value= "other"
          checked={gender === "other"}
          onchange={(e) =>
            setGender(e.target.value)
          }
          />
          other
          <label for="lang">
                        Your best Subject
                    </label>
                    <input
                        type="checkbox"
                        name="lang"
                        id="physics"
                        checked={subject.physics === true}
                        onChange={(e) =>
                            handleSubjectChange("physics")
                        }
                    />
                    physics
                    <input
                        type="checkbox"
                        name="lang"
                        id="chemistry"
                        checked={subject.chemistry === false}
                        onChange={(e) =>
                            handleSubjectChange("chemistry")
                        }
                    />
                    chemistry
                       <input
                        type="checkbox"
                        name="lang"
                        id="computerscience"
                        checked={subject.computerscience === true}
                        onChange={(e) =>
                            handleSubjectChange("computerscience")
                        }
                    />
                    computerscience
                    <label for="url">url*</label>
         <input 
          type="url"
          name="url"
          id="url"
          onchange={(e) =>
            setUrl(e.target.value)
          }
          placeholder="Enter url"
         />
          <label>select your choice</label>
                <select
                        name="select"
                        id="select"
                        value= "selectedoption"
                        onChange={(e) =>
                            setSelectedOption(
                                e.target.value
                            )
                        }
                    >
                        <option
                            value=""
                            disabled
                            selected= "SelectedOption === "

                        >
                             Select your Ans
                        </option>
                        <optgroup label="Beginers">
                            <option value="1">HTML</option>
                            <option value="2">CSS</option>
                            <option value="3">
                                JavaScript
                            </option>
                        </optgroup>
                        <optgroup label="Advance">
                            <option value="4">React</option>
                            <option value="5">Node</option>
                            <option value="6">
                                Express
                            </option>
                            <option value="t">
                                MongoDB
                            </option>
                        </optgroup>
                    </select>
                    <label for="about">About</label>
                    <textarea
                        name="about"
                        id="about"
                        cols="30"
                        rows="10"
                        onChange={(e) =>
                            setAbout(e.target.value)
                        }
                        placeholder="About your self"
                        required
                    ></textarea>
                    <button
                        type="reset"
                        value="reset"
                        onClick={() => handleReset()}
                    >
                        Reset
                    </button>
                    <button
                        type="submit"
                        value="Submit"
                        onClick={(e) => handleSubmit(e)}
                    >
                        Submit
                    </button>
                            
         
                    

        </form>
      </fieldset>
    </div>
  )

};

  

export default App;
