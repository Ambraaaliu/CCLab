if (matchMedia("(max-width: 767px), (max-height: 500px) and (pointer: coarse)").matches) {
    for (const video of document.querySelectorAll("video")) {
        video.muted = true;
        video.playsInline = true;
        video.controls = video.closest(".introVideo, .futureVideo") !== null;
    }
}
