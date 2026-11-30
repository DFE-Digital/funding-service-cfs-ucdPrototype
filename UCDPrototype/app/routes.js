//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// v1 routes
require('./routes/v1.js')
// v2 routes
require('./routes/v2.js')
// v3 routes
require('./routes/v3.js')
// v4routes
require('./routes/v4.js')

// Route from permissions page with dynamic version
router.post('/:version/permissions', function (request, response) {
   var selectedOption = request.body.fsName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/permissions-ERROR`);
   } else if (selectedOption === 'Dance and Drama Awards (DaDA)') {
      response.redirect(`/${version}/permissionsTableNoAdmin`);
   } else {
      response.redirect(`/${version}/permissionsTable`);
   }
});

// Route from permissions error page with dynamic version
router.post('/:version/permissions-ERROR', function (request, response) {
   var selectedOption = request.body.fsName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/permissions-ERROR`);
   } else if (selectedOption === 'Dance and Drama Awards (DaDA)') {
      response.redirect(`/${version}/permissionsTableNoAdmin`);
   } else {
      response.redirect(`/${version}/permissionsTable`);
   }
});

// Route from Admin page with dynamic version
router.post('/:version/adminUser', function (request, response) {
   var selectedOption = request.body.fsName;
   var selectedOption1 = request.body.fpName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/adminUser-ERROR`);
   }  else {
      response.redirect(`/${version}/adminUserManagePermission`);
   }
  
});

// Route from admin user error page with dynamic version
router.post('/:version/adminUser-ERROR', function (request, response) {
   var selectedOption = request.body.fsName;
   var selectedOption1 = request.body.fpName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/adminUser-ERROR`);
   }  else {
      response.redirect(`/${version}/adminUserManagePermission`);
   }
});

//Routes from admin page with dynamic version
router.post('/:version/admin', function (request, response) {
   var selectedOption = request.body.manageUser;
   var version = request.params.version; // Extract version from URL
   if (!selectedOption) {
      response.redirect(`/${version}/admin-ERROR`);
   } else if (selectedOption === 'user-permissions') {
      response.redirect(`/${version}/adminUser`);
   } else {
      response.redirect(`/${version}/adminFS`);
   }
});
//Routes from admin error page with dynamic version
router.post('/:version/admin-ERROR', function (request, response) {
   var selectedOption = request.body.manageUser;
   var version = request.params.version; // Extract version from URL
   if (!selectedOption) {
      response.redirect(`/${version}/admin-ERROR`);
   } else if (selectedOption === 'user-permissions') {
      response.redirect(`/${version}/adminUser`);
   } else {
      response.redirect(`/${version}/adminFS`);
   }
});


// Route from admin download  page with dynamic version
router.post('/:version/adminFS', function (request, response) {
   var selectedOption = request.body.fsName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/adminFS-ERROR`);
   } else {
      response.redirect(`/${version}/adminFS-success`);
   }
});
// Route from admin download error page with dynamic version
router.post('/:version/adminFS-ERROR', function (request, response) {
   var selectedOption = request.body.fsName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/adminFS-ERROR`);
   } else {
      response.redirect(`/${version}/adminFS-success`);
   }
});
// Route from Templates page with dynamic version
router.post('/:version/createTemplate', function (request, response) {
   var selectedOption = request.body.fsName;
   var selectedOption1 = request.body.fpName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/createTemplate-ERROR`);
   }  else {
      response.redirect(`/${version}/manageFundingLineStructure`);
   }
  
});
// Route from TemplatesError page with dynamic version
router.post('/:version/createTemplate-ERROR', function (request, response) {
   var selectedOption = request.body.fsName;
   var selectedOption1 = request.body.fpName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/createTemplate-ERROR`);
   }  else {
      response.redirect(`/${version}/manageFundingLineStructure`);
   }
  
});
// Route from PublishTemplate page with dynamic version
router.post('/:version/publishTemplate', function (request, response) {
   var selectedOption = request.body.moreDetail;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/publishTemplate-ERROR`);
   }  else {
      response.redirect(`/${version}/templatesPublishedSuccess`);
   }
  
});
// Route from PublishTemplateError page with dynamic version
router.post('/:version/publishTemplate-ERROR', function (request, response) {
   var selectedOption = request.body.moreDetail;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption) {
      response.redirect(`/${version}/publishTemplate-ERROR`);
   }  else {
      response.redirect(`/${version}/templatesPublishedSuccess`);
   }
  
});
// Route from CloneTemplate page with dynamic version
router.post('/:version/cloneTemplate', function (request, response) {
   var selectedOption = request.body.descChar;
   var selectedOption1 = request.body.fpName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/cloneTemplate-ERROR`);
   } 
   else {
      response.redirect(`/${version}/templatesClonedSuccess`);
   }
});   

// Route from CloneTemplate page error with dynamic version
router.post('/:version/cloneTemplate-ERROR', function (request, response) {
   var selectedOption = request.body.descChar;
   var selectedOption1 = request.body.fsName;
   var version = request.params.version; // Extract version from URL

   if (!selectedOption || !selectedOption1) {
      response.redirect(`/${version}/cloneTemplate-ERROR`);
   } 
   else {
      response.redirect(`/${version}/templatesClonedSuccess`);
   }
});   


  router.post('/:version/restoreDraftTemplate', function (request, response) {
    var decision = request.body.restoreTemplate;
  var version = request.params.version; // Extract version from URL
  if(!decision) {
    response.redirect(`/${version}/restoreDraftTemplate-ERROR`);
  } else
    if (decision === 'yes') {
      response.redirect(`/${version}/restoreDraftTemplate-Success`)
    } else {
      response.redirect(`/${version}/templatesVersionPublished`)
    }
  })

  router.post('/:version/restoreDraftTemplate-ERROR', function (request, response) {
    var decision = request.body.restoreTemplate;
  var version = request.params.version; // Extract version from URL
  
    if (decision === 'yes') {
      response.redirect(`/${version}/restoreDraftTemplate-Success`)
    } else {
      response.redirect(`/${version}/templatesVersionPublished`)
    }
  })
