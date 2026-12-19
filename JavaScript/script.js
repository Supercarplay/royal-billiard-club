$(document).ready(function () {
    $(".bxslider").bxSlider({
        pager: false,
    });
});

function showHideDiv(div){
    var x = document.getElementById(div);

    if(x.style.display == 'block'){
        x.style.display = 'none';
    } else {
        x.style.display = 'block';
    }

    return false;
}

$(document).ready(function() {
    $('.submit').on('click', function() {
      if($('#name').val() != '' && $('#phone').val() != '' && $('#number').val() != '' && $('time').val() != '') {
        fetch('/Javascript/send.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: $("#send_form").serialize(),
        }).then((response) => response.json())
        .then((data) => {
          if (data.status === 'ok') {
            $('send_form').addClass("send_success");
            setTimeout(() => $('#send_form').removeClass("send_success"), 4000);
          }
          if (data.status === 'error') {
            $('send_form').addClass("send_fail");
            setTimeout(() => $('#send_form').removeClass("send_fail"), 4000);
          }
        });
      } else {
        alert("Заполните обязательные поля!");
      }
    });
  });

$(document).ready(function() {
  $('.primary-nav-trigger').on('click', function(){
    $('.menu-icon').toggleClass('is-clicked'); 
    $('.primary-nav').toggleClass('is-visible');
    $('body').toggleClass('overflow-hidden');
  });
});
