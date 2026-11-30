//
// For guidance on how to add JavaScript see:
// https://prototype-kit.service.gov.uk/docs/adding-css-javascript-and-images
//

window.GOVUKPrototypeKit.documentReady(() => {

 
//use the accessibleAutocomplete.enhanceSelectElement function to enhance it into an funding stream autocomplete
  accessibleAutocomplete.enhanceSelectElement({
   
    selectElement: document.querySelector('#fs-name'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
  });

 
//use the accessibleAutocomplete.enhanceSelectElement function to enhance it into an funding period autocomplete
  accessibleAutocomplete.enhanceSelectElement({
   
    selectElement: document.querySelector('#fp-name'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
  });
  
accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#numerator'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});


  
accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#denominator'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});

accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#valueType'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});


accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#CalA'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});
accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#CalB'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});
accessibleAutocomplete.enhanceSelectElement({
    selectElement: document.querySelector('#aggregation-type'),
    defaultValue: '', // Set to a valid option from the source array
    autoselect: true,
    showAllValues: true, // shows dropdown on focus
    confirmOnBlur: false
});

 //use the accessibleAutocomplete.enhanceSelectElement function to enhance it into a funding Calculation autocomplete
  // accessibleAutocomplete.enhanceSelectElement({

  //   selectElement: document.querySelector('#fs-calcs'),
  //   defaultValue: '', // Set to a valid option from the source array
  //   autoselect: true,
  //   showAllValues: true, // shows dropdown on focus
  //   confirmOnBlur: false
  // });


});
