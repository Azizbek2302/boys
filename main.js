document.addEventListener('DOMContentLoaded', () => {
  const face = document.querySelector('.face');
  face.addEventListener('mouseover', () => {
    face.querySelector('.smile').style.borderBottomColor = '#ff0000';
  });
  face.addEventListener('mouseout', () => {
    face.querySelector('.smile').style.borderBottomColor = '#f5530b';
  });
});
