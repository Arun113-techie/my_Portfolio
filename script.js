document.addEventListener('DOMContentLoaded', function () {
  const video1 = document.getElementById('video1');
  const video2 = document.getElementById('video2');
  const video3 = document.getElementById('video3');

  const videoList = [video1, video2, video3];

  videoList.forEach(function (video) {
    if (video) {
      video.addEventListener('mouseover', function () {
        video.play();
      });

      video.addEventListener('mouseout', function () {
        video.pause();
      });
    }
  });
});