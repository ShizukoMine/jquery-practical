$(function () {
  
  // カルーセル
  $('.carousel').slick({
    autoplay: true,
    dots: true,
    infinite: true,
    autoplaySpeed: 5000,
    arrows: false,
    fade:true
  });


// ボタン表示

  $(window).scroll(function() {  
  if($(this).scrollTop() > 100) {
    $('#back-btn').fadeIn();
      } else {
    $('#back-btn').fadeOut();
    }
  });



  // リンクのホバー時に不透明度をアニメーションで変更する
  $('a, .item img').hover(
    function () {
      $(this).animate({ 'opacity': 0.6 }, 300);
    },
    function () {
      $(this).animate({ 'opacity': 1.0 }, 300);
    }
  );

  
  // ページ内リンクのスクロールをなめらかにする（スムーズスクロール）
  $('a[href^="#"]').click(function () {
    const speed = 2000  ;
    const href = $(this).attr('href');
    let $target;
    if (href == '#') {
        $target = $('html');
        } 
      else {  
        $target = $(href);
        }
        const position = $target.offset().top;
        $('html, body').animate({ 'scrollTop': position }, speed, 'swing');
      return false;
  });

// 指定の要素を拡大

  $('.works img').click(function () {
    const imgSrc = $(this).attr('src');
    const imgAlt = $(this).attr('alt');
    $('.big-img').attr({
      src: imgSrc,
      alt: imgAlt,
    });
      $('.modal').fadeIn();
    });

// クローズ
  $('.close-btn').click(function () {
    $('.modal').fadeOut();
  });
  
});