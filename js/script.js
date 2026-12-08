$(function () {
  var $pageTop = $('#js-page-top');

  // クリックでページ最上部へスクロール
  $pageTop.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });
});
