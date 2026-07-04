{
    console.log("outer block");
    {
        console.log("first block");
        {
            console.log("second block");
            const x=1;
            var y =2;
            console.log("const x = "+ x + " var y = "+ y);
            console.log("2nd block end")
        }
        console.log("1st block end");

    }
    console.log("THE END");
}