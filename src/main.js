// DEBUG: Add click logging to role cards
(function(){
  const log = msg => console.log('[ROLE DEBUG]', msg);

  // Add temporary click handlers for debugging
  const roleTutor = document.getElementById('roleTutor');
  const roleStudent = document.getElementById('roleStudent');
  const roleParent = document.getElementById('roleParent');

  if(roleTutor) {
    log('roleTutor found, adding debug click');
    roleTutor.addEventListener('click', e => {
      log('roleTutor clicked!');
      console.log('Event:', e);
    }, true);
  }

  if(roleStudent) {
    log('roleStudent found, adding debug click');
    roleStudent.addEventListener('click', e => {
      log('roleStudent clicked!');
      console.log('Event:', e);
    }, true);
  }

  if(roleParent) {
    log('roleParent found, adding debug click');
    roleParent.addEventListener('click', e => {
      log('roleParent clicked!');
      console.log('Event:', e);
    }, true);
  }
})();