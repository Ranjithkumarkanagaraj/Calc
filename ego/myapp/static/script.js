 function Append(x) {
        document.getElementById("display").value += x;
    }

    function remove() {
        document.getElementById("display").value = "";
    }

    function equalto() {
        var expr = document.getElementById("display").value;
        document.getElementById("display").value = eval(expr);
    }