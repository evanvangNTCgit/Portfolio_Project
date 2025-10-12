let projectInput = {
  title: '',
  desc: '',
  tTags: [],
  file: 'nothing',
};

const titleInput = document.getElementById('projecttitle');
// Adding an event listener to put it into my projectInput object for the user.
titleInput.addEventListener('input', () => {
  projectInput.title = titleInput.value;
});

const description = document.getElementById('message');
// Adding an event listener to put it into my projectInput object for the user.
description.addEventListener('input', () => {
  projectInput.desc = description.value;
});

// Lets get all of my technlogy tags.
let technlogyTags = document.querySelectorAll('.technologyTag');
// For each button...
technlogyTags.forEach((btn) => {
  // Sprint B1: Adding a try catch here to log the errors thrown if an error were to occur.
  try {
  // Add an event listener.
  btn.addEventListener('click', (e) => {
    // Prevent it from submitting the form.
    e.preventDefault();
    // Put the button in a variable so I can access the style property.
    const editThisButn = document.getElementById(btn.id);
    // Set it to a green value if in their technology tags and chosen.
    // Otherwise if not in their technlogy tags go back to white.
    if (editThisButn.style.backgroundColor === 'green') {
      editThisButn.style.backgroundColor = 'white';

      try{
      // Ok user wants to remove it... Go through every tag in the technlogy tags and match it to the tag they want to remove.
      projectInput.tTags.forEach((tag) => {
        if (tag === `${editThisButn.id}`) {
          // Found the index of the tag to remove.
          let removeHere = projectInput.tTags.indexOf(tag);

          // Now splice it at the index, the one meaning just remove the one here... 2 and it will remove the next to it and so on.
          projectInput.tTags.splice(removeHere, 1);
        }
      });
    }
    // Spring B1: Catching an error if an error happens after trying to remove a tag.
    catch{
        throw new Error('An error occured trying to remove desired tag. It was likely removed prematurely. Or failed to be added into the array initially.');
    }
    } else {
      try {
      // Ok user wants to add it let them know by styling it green and pushing it to the technlogy tags.
      editThisButn.style.backgroundColor = 'green';
      projectInput.tTags.push(`${editThisButn.id}`);
      }
      // Sprint B1: Throwing an error if the push to technlogyTags array fails.
      catch{
        throw new Error('Failed to push tag to project input. Likely failed to initialize the technlogy tag property.');
      }
    }
  }); 
}
catch (e){
  console.log(`Error happened trying to add event listeners to the technlogy tags: ${e.message}`);
}
});

const imageInput = document.getElementById('imageFile');
// Adding an event listener to to check if the user put a valid image file.
imageInput.addEventListener('input', () => {
  checkFileInput(imageInput.value);
});

function checkFileInput(input) {
  try {
    // We check if the file submitted by the user is a PNG or JPG. Which are image file extensions.
    if (input.includes('JPG') || input.includes('PNG')) {
      projectInput.file = input;
      return true;
    } else {
      // Let the user know the file is not valid.
      window.alert('Warning: This is not a valid image file.');
      return false;
    }
  } catch {
    console.log('An error happened trying to check file input.');
  }
}

const submitButon = document.getElementById('submit-buttonPA');
submitButon.addEventListener('click', (e) => {
  // Sprint b1: Adding a try catch to log errors that happen when submitting form.
  try {
  // Prevent my form from submitting before checking inputs.
  e.preventDefault();

  // Check if the file is valid...
  if(!checkFileInput(imageInput.value)){
    window.alert('Please put in a proper file.')

    // Ok stop this function something didnt pass...
    return;
  }
  // Check if the user put in a technlogy tag...
  else if (projectInput.tTags <= 0){
    window.alert('Please choose one or more technlogy tag(s).');

    // Ok stop this function something didnt pass...
    return;
  } 
  // Check if the user put in a description.
  else if (projectInput.desc.length <= 0){
    window.alert('Please put in a description.');

    // Ok stop this function something didnt pass...
    return;
  }
  // Check if the user put in a title.
  else if (projectInput.title.length <= 0){
    window.alert('Please put in a valid title.');

    // Ok stop this function something didnt pass...
    return;
  }

  // Ok it passed everything lets submit this form.
  const form = document.getElementById('projectForm');
  if(!form){
    // Okay lets just reload it if the form could not be found.
      location.reload();
  } else {
  form.submit();
  }
}
catch (e){
  console.log(`Error happened trying to submit form: ${e.message}`);
}
})

function printInput() {
  console.table(projectInput);
}
