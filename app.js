
    function generateCard() {
      let name = document.getElementById('name').value;
      let email = document.getElementById('email').value;
      let course = document.getElementById('course').value;
      let roll = document.getElementById('roll').value;
      let batch = document.getElementById('batch').value;
      let photoInput = document.getElementById('photo');

      let imgURL = '';
      if (photoInput.files && photoInput.files[0]) {
        imgURL = URL.createObjectURL(photoInput.files[0]);
      }

      let cardHTML = `
        <div class="id-card">
          <img src="${imgURL}" alt="Student Photo">
          <h3>${name}</h3>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Course:</strong> ${course}</p>
          <p><strong>Roll Number:</strong> ${roll}</p>
          <p><strong>Batch Number:</strong> ${batch}</p>
        </div>
      `;

      document.getElementById('cardOutput').innerHTML = cardHTML;
    }
