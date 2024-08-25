function showErrorToaster(msg='Something went wrong!'){
    setTimeout(function() {
                toastr.options = {
                  "closeButton": true,
                  "debug": false,
                  "progressBar": true,
                  "preventDuplicates": false,
                  "positionClass": "toast-top-right",
                  "onclick": null,
                  "showDuration": "4000",
                  "hideDuration": "3000",
                  "timeOut": "7000",
                  "extendedTimeOut": "1000",
                  "showEasing": "swing",
                  "hideEasing": "linear",
                  "showMethod": "fadeIn",
                  "hideMethod": "fadeOut"
                };
                toastr.error(msg, 'Error');
    
            }, 1300);
    }
    function showWarningMsg(msg='Something went wrong!'){
    setTimeout(function() {
                toastr.options = {
                  "closeButton": true,
                  "debug": false,
                  "progressBar": true,
                  "preventDuplicates": false,
                  "positionClass": "toast-top-right",
                  "onclick": null,
                  "showDuration": "400",
                  "hideDuration": "3000",
                  "timeOut": "7000",
                  "extendedTimeOut": "1000",
                  "showEasing": "swing",
                  "hideEasing": "linear",
                  "showMethod": "fadeIn",
                  "hideMethod": "fadeOut"
                };
                toastr.success(msg, 'Warning');
    
            }, 1300);
    }
    function showSuccessToaster(msg='Operation completed successfully.'){
    setTimeout(function() {
                toastr.options = {
                  "closeButton": true,
                  "debug": false,
                  "progressBar": true,
                  "preventDuplicates": false,
                  "positionClass": "toast-top-right",
                  "onclick": null,
                  "showDuration": "4000",
                  "hideDuration": "3000",
                  "timeOut": "7000",
                  "extendedTimeOut": "3000",
                  "showEasing": "swing",
                  "hideEasing": "linear",
                  "showMethod": "fadeIn",
                  "hideMethod": "fadeOut"
                };
                toastr.success(msg, 'Success');
    
            }, 500);
    }
    function showErrors(msg='Something went wrong!',messages=null){
    if (messages) {
      $('#apilistmsg').html(`<div class="alert alert-danger alert-dismissable">
                                <button aria-hidden="true" data-dismiss="alert" class="close" type="button">×</button>
                                ${messages}
                            </div>`);
    }else{
    $('#apilistmsg').html(`<div class="alert alert-danger alert-dismissable">
                                <button aria-hidden="true" data-dismiss="alert" class="close" type="button">×</button>
                                ${msg} please contact support.
                            </div>`);
    }
    return true;
    }
    function handleAjaxError(jqXHR, errorThrown, formId, msgDiv=null){
      console.log('AJX ERROR: ', jqXHR, errorThrown)
      msg = ''
    if(jqXHR.status >= 500){
      msg = 'Something went wrong! please contact support.';
    }
    else if(jqXHR.status >= 400 && jqXHR.status < 500){
      if(jqXHR.status == 404){
        msg = `URL not found. Contact Administrator!`
      }
      else if (jqXHR.status == 400) {
        msg = 'Validation Error';
        let msgs = '<ul>';
        
        for (const iterator in jqXHR.responseJSON.errors) {
        msgs += `<li>${jqXHR.responseJSON.errors[iterator]}</li>`;
        showFieldError(formId, iterator, jqXHR.responseJSON.errors[iterator]);
        }
        msgs += '</ul>';
        if(msgDiv){
          msgDiv.html(`<div class="alert alert-danger">${msgs}</div>`);
        }
      }  
    }
    else if(errorThrown == 'timeout'){
      msg ='Request timeout, Please check your internet connection!';
    }
    else{
      msg = 'An error occured!';
    }
    showErrorToaster(msg);
    
    }
    function updateOnlineStatus(){let content = document.getElementById("onlinestatus"); let iconEle = document.getElementById("onlinestatusIcon"); let textContent = `You are ${navigator.onLine ? "Online" : "Offline"} `; content.textContent = textContent; iconEle.className = navigator.onLine ? 'green' : 'red';}
    document.addEventListener("DOMContentLoaded", function () {  updateOnlineStatus();  window.addEventListener('online',  updateOnlineStatus);  window.addEventListener('offline', updateOnlineStatus);});
    // $(function(){
  var showSessionExpireCountdown = setInterval(function(){
      //console.log('date_future', ftime, new Date(ftime))
        date_future = new Date(ftime);
        date_now = new Date();
      
        seconds1 = Math.floor((date_future - (date_now))/1000);
        minutes1 = Math.floor(seconds1/60);
        hours1 = Math.floor(minutes1/60);
        days = Math.floor(hours1/24);
        
        hours = hours1-(days*24);
        minutes = minutes1-(hours1*60);
        seconds = seconds1-(minutes1*60);
        console.log('FTIME: ', date_future)
        console.log('date_now: ', date_now, 'days: ', days, 'hours: ', hours, 'minutes: ', minutes, 'seconds: ', seconds)
      
        let str = ''
        if(days > 1) {
          str += `${days} days`
        }
        else if(days == 1){
          str += 'tomorrow'
        } else {
          if(hours > 0){
            str += ` ${hours} hours,`
          }
          if(minutes > 0){
            str += ` ${minutes} minutes,`
          }
          str += ` ${seconds.toFixed(0)} seconds`
        }
                document.getElementById("expiresdt").innerText =str;
  },1000);