Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Login Growin Travel', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
          
        })
beforeEach(() => {
  cy.viewport(1280, 720)
})

it('should login with valid credentials', () => {
    cy.visit('https://cms-growintravel.mijurnal.com');
    //login
    cy.get('#authArea').click()
    cy.get('#login-form > :nth-child(1) > input', { timeout: 10000 }).type('admin123@gmail.com');
    cy.get('#login-password').type('Admin@123')
    cy.get('#login-form > .auth-button').click()
    cy.get('.swal2-confirm').click()

    //menu informasi
    cy.get('#preloader', { timeout: 20000 }).should('not.be.visible');
    cy.get(':nth-child(19) > .collapsed').click()

    //menu daftar informasi
    cy.get('#informations > .nav > :nth-child(1) > .nav-link').click()

    //tambah daftar infomasi
    cy.get('.row > .ms-auto > .btn').click()
    cy.get('#title').type("Alun Alun")
    cy.get('#TipeDropdown').click()
    cy.get('.dropdown-item').click()
    cy.get('.row > :nth-child(4)').type("Albed Dwi Saputra")
    cy.get('#references').type("Kalo ditanya dapat dari mana, semua berasal dari chat yang tidak kunjung di bales")
    // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Alun-alun Bojonegoro adalah sebuah tanah lapang yang berada di pusat Kabupaten Bojonegoro, Jawa Timur. alun-alun ini juga digunakan untuk berbagai kegiatan masyarakat, yaitu; salat Ied, pertandingan voly, konser musik, pertunjukan wayang kulit, dan sebagainya. Di bagian barat alun-alun berdiri Masjid Agung Bojonegoro.</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });
    cy.get('input[type="file"]', { timeout: 10000 }).eq(1)
    .selectFile('cypress/fixtures/alun bjn.jpeg', { force: true });
    cy.get('input[type="file"]', { timeout: 10000 }).eq(1)
    .selectFile('cypress/fixtures/alun bjn2.jpeg', { force: true });
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //pencarian
    cy.get('#searchName').type("Alun Alun")
    cy.get('#searchName').clear()
    cy.get('#typeFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(6) > .dropdown-item').click()
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    //edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#title').clear()
    cy.get('#title').invoke('val', '').type('Alun Alun Bojonegoro', { force: true })
    cy.get('#submitButton').click()
    cy.get('.swal2-confirm').click()

    //pilih untuk di uplaoud
    // cy.wait(1000);
    // cy.get(':nth-child(1) > :nth-child(1) > .row-checkbox').click()
    // cy.get('#upload-btn').click()
    // cy.get('.swal2-confirm').click()
    // cy.get(':nth-child(1) > :nth-child(1) > .row-checkbox').click()

    //hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-confirm').click()

         
})
})