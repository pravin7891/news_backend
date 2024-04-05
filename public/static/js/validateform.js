let fieldErrors = {};

function field_check(name, label, required=false){
  //console.log('fielcheck: ',name, label, required);
  let field = $(`*[id=${name}]`);
  let nameVal = $(field).val();
  $(field).removeClass('is-valid is-invalid');
  var feedbackBlock = $(field).siblings('p.feedback');
  if(!feedbackBlock){ feedbackBlock = $(field).after('<p class="feedback"></p>');}
  var EMAIL_REGEX = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  var PHONE =  /^(\+)?([0-9 \-\(\)\[\]]+){5,19}$/gm
  if(nameVal == '' && required){
    fieldError = true; fieldErrors[name] = `${label} is Required.`;
    $(field).addClass('is-invalid');
    $(feedbackBlock).addClass('error').html(`${label} is Required.`);
    return;
  } 
  
  fieldError = false;
  $(feedbackBlock).removeClass('error').html('');
  //fieldErrors.findIndex(a => a.a == 'Mac')
  if(fieldErrors[name] != undefined){delete fieldErrors[name];}
  $(field).addClass('is-valid');   
  $(feedbackBlock).remove();   
}
function showFieldError(formId, name, error) {
  const field = $(`#${formId} *[name=${name}]`);
  var feedbackBlock = field.siblings('p.feedback');
  if(feedbackBlock.length == 0){ field.after('<p class="feedback"></p>'); feedbackBlock = field.siblings('p.feedback');}
  $(feedbackBlock).addClass('error').html(`${error}`);
  $(field).addClass('is-invalid');
}
$(document).ready(function() {
    $("[id^='inp_']").keyup(function(){
      console.log('KEYYYY UPPPP NAME');
      field_check($(this).attr('id'), $(this).attr('data-label'), $(this).attr('data-required') == 'true'?true:false);
    });
    $("select[id^='inp_']").on('change', function(){
      console.log('KEYYYY UPPPP NAME');
      field_check($(this).attr('id'), $(this).attr('data-label'), $(this).attr('data-required') == 'true'?true:false);
    });
});
