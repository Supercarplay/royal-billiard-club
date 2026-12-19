<?php
    $name = $_POST['name'];
    $phone = $_POST['phone'];
    $number = $_POST['number'];
    $time = $_POST['time'];

    $name = trim(urldecode(htmlspecialchars($name)));
    $phone = trim(urldecode(htmlspecialchars($phone)));
    $number = trim(urldecode(htmlspecialchars($number)));
    $time = trim(urldecode(htmlspecialchars($time)));

    if (mail('***@rambler.ru', 'Новая бронь на стол',
        "<h1>На сайте Бильядного клуба Royal обработано бронирование стола</h1> 
        <br>от: <b>".$name."</b>
        <br>Телефон: <b>".$phone."</b>
        <br> <b>".$name."</b> <br>выбрал стол ".$number."
        <br>Стол забронировали на <b>".$time."</b>
        <br>Поздравляю с бронью",
        "From: bkroyal.ru\r\n". "Content-type: text/html\r\n"
    )) {
        echo '{"status": "ok"}';
    } else {
        echo '{"status": "error"}';
    }
?>