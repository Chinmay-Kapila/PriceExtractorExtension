chrome.runtime.onMessage.addListener(function(request, sender, sendResponse)
{
    if(request.action == "extract")
    {

        var results = [];

        var elements = document.querySelectorAll(
            "div,span,p,td,li,h1,h2,h3,h4,h5"
        );
        for(var i=0;i<elements.length;i++)
        {
            var text = elements[i].innerText;
            if(!text)
            {
                continue;
            }
            var price = text.match(/₹?\$?\s?\d[\d,]*\.?\d*/);
            if(price)
            {
                var p = price[0];
                p = p.replace("₹","");
                p = p.replace("$","");
                p = p.replace(/,/g,"");
                if(Number(p) > 10)
                {
                    results.push({
                        item: text.substring(0,40),
                        price: p
                    });
                }
            }
        }
        var finalResult = [];
        for(var i=0;i<results.length;i++)
        {
            var found = false;
            for(var j=0;j<finalResult.length;j++)
            {
                if(finalResult[j].price == results[i].price)
                {
                    found = true;
                }
            }
            if(found == false)
            {
                finalResult.push(results[i]);
            }
        }
        sendResponse(finalResult);
    }
});