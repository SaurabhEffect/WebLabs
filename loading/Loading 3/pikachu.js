$(document).ready(function () {
  $(".loading").height($(window).height());
  $(".loading").width($(window).width());
  $(window).mousemove(function (e) {
    "use strict";
    $(".original").css({
      left: e.pageX - 16,
      top: e.pageY - 16,
    });
  });
  var colors = [
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#96ceb4",
    "#fdd835",
    "#ff9f43",
    "#a55eea",
  ];
  var colorIndex = 0;

  $("body").on("click", function (e) {
    "use strict";
    var clone = $(".original")
      .clone(true)
      .appendTo("body")
      .css({
        left: e.pageX - 16,
        top: e.pageY - 16,
        backgroundColor: colors[colorIndex % colors.length],
        boxShadow: "0 0 15px " + colors[colorIndex % colors.length],
      })
      .removeClass("original");

    colorIndex++;
    setTimeout(function () {
      clone.fadeOut(500, function () {
        clone.remove();
      });
    }, 3000);
  });
  var progress = 0;
  var loadingInterval = setInterval(function () {
    progress += Math.random() * 8 + 2;
    if (progress > 100) progress = 100;

    $("#progressBar").animate({ width: progress + "%" }, 200);
    $("#percentage").text(Math.floor(progress) + "%");

    if (progress >= 100) {
      clearInterval(loadingInterval);
      setTimeout(function () {
        $(".loading").fadeOut(1000);
      }, 1500);
    }
  }, 400);
  function createParticle() {
    var particle = $('<div class="particle"></div>');
    var leftPos = Math.random() * $(window).width();
    var animationDuration = Math.random() * 3 + 2;
    var size = Math.random() * 4 + 2;

    particle.css({
      left: leftPos + "px",
      bottom: "-10px",
      width: size + "px",
      height: size + "px",
      animationDuration: animationDuration + "s",
    });

    $(".particles").append(particle);
    setTimeout(function () {
      particle.remove();
    }, animationDuration * 1000);
  }
  setInterval(createParticle, 300);
});
