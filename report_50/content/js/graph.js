/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 70.0, "minX": 0.0, "maxY": 5656.0, "series": [{"data": [[0.0, 70.0], [0.1, 70.0], [0.2, 70.0], [0.3, 70.0], [0.4, 70.0], [0.5, 70.0], [0.6, 70.0], [0.7, 70.0], [0.8, 72.0], [0.9, 72.0], [1.0, 72.0], [1.1, 72.0], [1.2, 72.0], [1.3, 74.0], [1.4, 74.0], [1.5, 74.0], [1.6, 75.0], [1.7, 75.0], [1.8, 75.0], [1.9, 75.0], [2.0, 75.0], [2.1, 75.0], [2.2, 75.0], [2.3, 75.0], [2.4, 75.0], [2.5, 75.0], [2.6, 75.0], [2.7, 75.0], [2.8, 75.0], [2.9, 75.0], [3.0, 75.0], [3.1, 75.0], [3.2, 76.0], [3.3, 76.0], [3.4, 76.0], [3.5, 76.0], [3.6, 77.0], [3.7, 77.0], [3.8, 77.0], [3.9, 77.0], [4.0, 78.0], [4.1, 78.0], [4.2, 78.0], [4.3, 78.0], [4.4, 78.0], [4.5, 78.0], [4.6, 78.0], [4.7, 78.0], [4.8, 79.0], [4.9, 79.0], [5.0, 79.0], [5.1, 79.0], [5.2, 79.0], [5.3, 79.0], [5.4, 79.0], [5.5, 79.0], [5.6, 80.0], [5.7, 80.0], [5.8, 80.0], [5.9, 80.0], [6.0, 84.0], [6.1, 84.0], [6.2, 84.0], [6.3, 84.0], [6.4, 84.0], [6.5, 84.0], [6.6, 84.0], [6.7, 84.0], [6.8, 85.0], [6.9, 85.0], [7.0, 85.0], [7.1, 85.0], [7.2, 86.0], [7.3, 86.0], [7.4, 86.0], [7.5, 86.0], [7.6, 86.0], [7.7, 87.0], [7.8, 87.0], [7.9, 87.0], [8.0, 87.0], [8.1, 87.0], [8.2, 87.0], [8.3, 87.0], [8.4, 88.0], [8.5, 88.0], [8.6, 88.0], [8.7, 88.0], [8.8, 90.0], [8.9, 90.0], [9.0, 90.0], [9.1, 90.0], [9.2, 90.0], [9.3, 91.0], [9.4, 91.0], [9.5, 91.0], [9.6, 91.0], [9.7, 91.0], [9.8, 91.0], [9.9, 91.0], [10.0, 91.0], [10.1, 91.0], [10.2, 91.0], [10.3, 91.0], [10.4, 93.0], [10.5, 93.0], [10.6, 93.0], [10.7, 93.0], [10.8, 93.0], [10.9, 93.0], [11.0, 93.0], [11.1, 93.0], [11.2, 93.0], [11.3, 93.0], [11.4, 93.0], [11.5, 93.0], [11.6, 94.0], [11.7, 94.0], [11.8, 94.0], [11.9, 94.0], [12.0, 95.0], [12.1, 95.0], [12.2, 95.0], [12.3, 95.0], [12.4, 95.0], [12.5, 95.0], [12.6, 95.0], [12.7, 95.0], [12.8, 96.0], [12.9, 96.0], [13.0, 96.0], [13.1, 96.0], [13.2, 96.0], [13.3, 96.0], [13.4, 96.0], [13.5, 96.0], [13.6, 96.0], [13.7, 96.0], [13.8, 96.0], [13.9, 96.0], [14.0, 96.0], [14.1, 96.0], [14.2, 96.0], [14.3, 96.0], [14.4, 96.0], [14.5, 96.0], [14.6, 96.0], [14.7, 96.0], [14.8, 97.0], [14.9, 97.0], [15.0, 97.0], [15.1, 97.0], [15.2, 97.0], [15.3, 97.0], [15.4, 97.0], [15.5, 97.0], [15.6, 97.0], [15.7, 97.0], [15.8, 97.0], [15.9, 97.0], [16.0, 97.0], [16.1, 97.0], [16.2, 97.0], [16.3, 97.0], [16.4, 97.0], [16.5, 98.0], [16.6, 98.0], [16.7, 98.0], [16.8, 98.0], [16.9, 98.0], [17.0, 98.0], [17.1, 98.0], [17.2, 98.0], [17.3, 99.0], [17.4, 99.0], [17.5, 99.0], [17.6, 100.0], [17.7, 100.0], [17.8, 100.0], [17.9, 100.0], [18.0, 100.0], [18.1, 100.0], [18.2, 100.0], [18.3, 100.0], [18.4, 100.0], [18.5, 100.0], [18.6, 100.0], [18.7, 100.0], [18.8, 100.0], [18.9, 100.0], [19.0, 100.0], [19.1, 100.0], [19.2, 100.0], [19.3, 101.0], [19.4, 101.0], [19.5, 101.0], [19.6, 101.0], [19.7, 101.0], [19.8, 101.0], [19.9, 101.0], [20.0, 101.0], [20.1, 102.0], [20.2, 102.0], [20.3, 102.0], [20.4, 102.0], [20.5, 102.0], [20.6, 102.0], [20.7, 102.0], [20.8, 102.0], [20.9, 103.0], [21.0, 103.0], [21.1, 103.0], [21.2, 103.0], [21.3, 104.0], [21.4, 104.0], [21.5, 104.0], [21.6, 105.0], [21.7, 105.0], [21.8, 105.0], [21.9, 105.0], [22.0, 106.0], [22.1, 106.0], [22.2, 106.0], [22.3, 106.0], [22.4, 106.0], [22.5, 106.0], [22.6, 106.0], [22.7, 106.0], [22.8, 107.0], [22.9, 107.0], [23.0, 107.0], [23.1, 107.0], [23.2, 107.0], [23.3, 107.0], [23.4, 107.0], [23.5, 107.0], [23.6, 110.0], [23.7, 110.0], [23.8, 110.0], [23.9, 110.0], [24.0, 110.0], [24.1, 110.0], [24.2, 110.0], [24.3, 110.0], [24.4, 110.0], [24.5, 110.0], [24.6, 110.0], [24.7, 110.0], [24.8, 113.0], [24.9, 113.0], [25.0, 113.0], [25.1, 113.0], [25.2, 113.0], [25.3, 113.0], [25.4, 113.0], [25.5, 113.0], [25.6, 114.0], [25.7, 114.0], [25.8, 114.0], [25.9, 114.0], [26.0, 115.0], [26.1, 115.0], [26.2, 115.0], [26.3, 115.0], [26.4, 115.0], [26.5, 115.0], [26.6, 115.0], [26.7, 115.0], [26.8, 117.0], [26.9, 117.0], [27.0, 117.0], [27.1, 117.0], [27.2, 117.0], [27.3, 117.0], [27.4, 117.0], [27.5, 117.0], [27.6, 118.0], [27.7, 118.0], [27.8, 118.0], [27.9, 118.0], [28.0, 118.0], [28.1, 118.0], [28.2, 118.0], [28.3, 118.0], [28.4, 118.0], [28.5, 118.0], [28.6, 118.0], [28.7, 118.0], [28.8, 118.0], [28.9, 118.0], [29.0, 118.0], [29.1, 118.0], [29.2, 118.0], [29.3, 118.0], [29.4, 118.0], [29.5, 118.0], [29.6, 119.0], [29.7, 119.0], [29.8, 119.0], [29.9, 119.0], [30.0, 120.0], [30.1, 120.0], [30.2, 120.0], [30.3, 120.0], [30.4, 121.0], [30.5, 121.0], [30.6, 121.0], [30.7, 121.0], [30.8, 121.0], [30.9, 121.0], [31.0, 121.0], [31.1, 121.0], [31.2, 121.0], [31.3, 121.0], [31.4, 121.0], [31.5, 121.0], [31.6, 121.0], [31.7, 121.0], [31.8, 121.0], [31.9, 121.0], [32.0, 121.0], [32.1, 121.0], [32.2, 121.0], [32.3, 121.0], [32.4, 121.0], [32.5, 121.0], [32.6, 121.0], [32.7, 121.0], [32.8, 122.0], [32.9, 122.0], [33.0, 122.0], [33.1, 122.0], [33.2, 122.0], [33.3, 122.0], [33.4, 122.0], [33.5, 122.0], [33.6, 123.0], [33.7, 123.0], [33.8, 123.0], [33.9, 123.0], [34.0, 123.0], [34.1, 123.0], [34.2, 123.0], [34.3, 123.0], [34.4, 123.0], [34.5, 123.0], [34.6, 123.0], [34.7, 123.0], [34.8, 125.0], [34.9, 125.0], [35.0, 125.0], [35.1, 125.0], [35.2, 125.0], [35.3, 125.0], [35.4, 125.0], [35.5, 125.0], [35.6, 125.0], [35.7, 125.0], [35.8, 125.0], [35.9, 125.0], [36.0, 125.0], [36.1, 125.0], [36.2, 125.0], [36.3, 125.0], [36.4, 126.0], [36.5, 126.0], [36.6, 126.0], [36.7, 126.0], [36.8, 126.0], [36.9, 126.0], [37.0, 126.0], [37.1, 126.0], [37.2, 128.0], [37.3, 128.0], [37.4, 128.0], [37.5, 128.0], [37.6, 128.0], [37.7, 128.0], [37.8, 128.0], [37.9, 128.0], [38.0, 130.0], [38.1, 130.0], [38.2, 130.0], [38.3, 130.0], [38.4, 132.0], [38.5, 132.0], [38.6, 132.0], [38.7, 132.0], [38.8, 133.0], [38.9, 133.0], [39.0, 133.0], [39.1, 133.0], [39.2, 133.0], [39.3, 133.0], [39.4, 133.0], [39.5, 133.0], [39.6, 133.0], [39.7, 133.0], [39.8, 133.0], [39.9, 133.0], [40.0, 135.0], [40.1, 135.0], [40.2, 135.0], [40.3, 135.0], [40.4, 146.0], [40.5, 146.0], [40.6, 146.0], [40.7, 146.0], [40.8, 146.0], [40.9, 146.0], [41.0, 146.0], [41.1, 146.0], [41.2, 147.0], [41.3, 147.0], [41.4, 147.0], [41.5, 147.0], [41.6, 149.0], [41.7, 149.0], [41.8, 149.0], [41.9, 149.0], [42.0, 158.0], [42.1, 158.0], [42.2, 158.0], [42.3, 158.0], [42.4, 158.0], [42.5, 158.0], [42.6, 158.0], [42.7, 158.0], [42.8, 159.0], [42.9, 159.0], [43.0, 159.0], [43.1, 159.0], [43.2, 161.0], [43.3, 161.0], [43.4, 161.0], [43.5, 161.0], [43.6, 165.0], [43.7, 165.0], [43.8, 165.0], [43.9, 165.0], [44.0, 165.0], [44.1, 165.0], [44.2, 165.0], [44.3, 165.0], [44.4, 166.0], [44.5, 166.0], [44.6, 166.0], [44.7, 166.0], [44.8, 172.0], [44.9, 172.0], [45.0, 172.0], [45.1, 172.0], [45.2, 172.0], [45.3, 172.0], [45.4, 172.0], [45.5, 172.0], [45.6, 174.0], [45.7, 174.0], [45.8, 174.0], [45.9, 174.0], [46.0, 177.0], [46.1, 177.0], [46.2, 177.0], [46.3, 177.0], [46.4, 181.0], [46.5, 181.0], [46.6, 181.0], [46.7, 181.0], [46.8, 182.0], [46.9, 182.0], [47.0, 182.0], [47.1, 182.0], [47.2, 183.0], [47.3, 183.0], [47.4, 183.0], [47.5, 183.0], [47.6, 183.0], [47.7, 183.0], [47.8, 183.0], [47.9, 183.0], [48.0, 188.0], [48.1, 188.0], [48.2, 188.0], [48.3, 188.0], [48.4, 188.0], [48.5, 188.0], [48.6, 188.0], [48.7, 188.0], [48.8, 188.0], [48.9, 188.0], [49.0, 188.0], [49.1, 188.0], [49.2, 197.0], [49.3, 197.0], [49.4, 197.0], [49.5, 197.0], [49.6, 199.0], [49.7, 199.0], [49.8, 199.0], [49.9, 199.0], [50.0, 202.0], [50.1, 202.0], [50.2, 202.0], [50.3, 202.0], [50.4, 203.0], [50.5, 203.0], [50.6, 203.0], [50.7, 203.0], [50.8, 203.0], [50.9, 203.0], [51.0, 203.0], [51.1, 203.0], [51.2, 205.0], [51.3, 205.0], [51.4, 205.0], [51.5, 205.0], [51.6, 210.0], [51.7, 210.0], [51.8, 210.0], [51.9, 210.0], [52.0, 229.0], [52.1, 229.0], [52.2, 229.0], [52.3, 229.0], [52.4, 250.0], [52.5, 250.0], [52.6, 250.0], [52.7, 250.0], [52.8, 251.0], [52.9, 251.0], [53.0, 251.0], [53.1, 251.0], [53.2, 270.0], [53.3, 270.0], [53.4, 270.0], [53.5, 270.0], [53.6, 284.0], [53.7, 284.0], [53.8, 284.0], [53.9, 284.0], [54.0, 286.0], [54.1, 286.0], [54.2, 286.0], [54.3, 286.0], [54.4, 286.0], [54.5, 286.0], [54.6, 286.0], [54.7, 286.0], [54.8, 287.0], [54.9, 287.0], [55.0, 287.0], [55.1, 287.0], [55.2, 290.0], [55.3, 290.0], [55.4, 290.0], [55.5, 290.0], [55.6, 291.0], [55.7, 291.0], [55.8, 291.0], [55.9, 291.0], [56.0, 294.0], [56.1, 294.0], [56.2, 294.0], [56.3, 294.0], [56.4, 295.0], [56.5, 295.0], [56.6, 295.0], [56.7, 295.0], [56.8, 296.0], [56.9, 296.0], [57.0, 296.0], [57.1, 296.0], [57.2, 297.0], [57.3, 297.0], [57.4, 297.0], [57.5, 297.0], [57.6, 298.0], [57.7, 298.0], [57.8, 298.0], [57.9, 298.0], [58.0, 299.0], [58.1, 299.0], [58.2, 299.0], [58.3, 299.0], [58.4, 302.0], [58.5, 302.0], [58.6, 302.0], [58.7, 302.0], [58.8, 303.0], [58.9, 303.0], [59.0, 303.0], [59.1, 303.0], [59.2, 304.0], [59.3, 304.0], [59.4, 304.0], [59.5, 304.0], [59.6, 305.0], [59.7, 305.0], [59.8, 305.0], [59.9, 305.0], [60.0, 309.0], [60.1, 309.0], [60.2, 309.0], [60.3, 309.0], [60.4, 309.0], [60.5, 309.0], [60.6, 309.0], [60.7, 309.0], [60.8, 310.0], [60.9, 310.0], [61.0, 310.0], [61.1, 310.0], [61.2, 315.0], [61.3, 315.0], [61.4, 315.0], [61.5, 315.0], [61.6, 315.0], [61.7, 315.0], [61.8, 315.0], [61.9, 315.0], [62.0, 319.0], [62.1, 319.0], [62.2, 319.0], [62.3, 319.0], [62.4, 321.0], [62.5, 321.0], [62.6, 321.0], [62.7, 321.0], [62.8, 321.0], [62.9, 321.0], [63.0, 321.0], [63.1, 321.0], [63.2, 322.0], [63.3, 322.0], [63.4, 322.0], [63.5, 322.0], [63.6, 322.0], [63.7, 322.0], [63.8, 322.0], [63.9, 322.0], [64.0, 323.0], [64.1, 323.0], [64.2, 323.0], [64.3, 323.0], [64.4, 326.0], [64.5, 326.0], [64.6, 326.0], [64.7, 326.0], [64.8, 326.0], [64.9, 326.0], [65.0, 326.0], [65.1, 326.0], [65.2, 327.0], [65.3, 327.0], [65.4, 327.0], [65.5, 327.0], [65.6, 328.0], [65.7, 328.0], [65.8, 328.0], [65.9, 328.0], [66.0, 332.0], [66.1, 332.0], [66.2, 332.0], [66.3, 332.0], [66.4, 334.0], [66.5, 334.0], [66.6, 334.0], [66.7, 334.0], [66.8, 338.0], [66.9, 338.0], [67.0, 338.0], [67.1, 338.0], [67.2, 338.0], [67.3, 338.0], [67.4, 338.0], [67.5, 338.0], [67.6, 340.0], [67.7, 340.0], [67.8, 340.0], [67.9, 340.0], [68.0, 342.0], [68.1, 342.0], [68.2, 342.0], [68.3, 342.0], [68.4, 345.0], [68.5, 345.0], [68.6, 345.0], [68.7, 345.0], [68.8, 345.0], [68.9, 345.0], [69.0, 345.0], [69.1, 345.0], [69.2, 352.0], [69.3, 352.0], [69.4, 352.0], [69.5, 352.0], [69.6, 353.0], [69.7, 353.0], [69.8, 353.0], [69.9, 353.0], [70.0, 353.0], [70.1, 353.0], [70.2, 353.0], [70.3, 353.0], [70.4, 367.0], [70.5, 367.0], [70.6, 367.0], [70.7, 367.0], [70.8, 369.0], [70.9, 369.0], [71.0, 369.0], [71.1, 369.0], [71.2, 384.0], [71.3, 384.0], [71.4, 384.0], [71.5, 384.0], [71.6, 396.0], [71.7, 396.0], [71.8, 396.0], [71.9, 396.0], [72.0, 399.0], [72.1, 399.0], [72.2, 399.0], [72.3, 399.0], [72.4, 413.0], [72.5, 413.0], [72.6, 413.0], [72.7, 413.0], [72.8, 416.0], [72.9, 416.0], [73.0, 416.0], [73.1, 416.0], [73.2, 417.0], [73.3, 417.0], [73.4, 417.0], [73.5, 417.0], [73.6, 420.0], [73.7, 420.0], [73.8, 420.0], [73.9, 420.0], [74.0, 438.0], [74.1, 438.0], [74.2, 438.0], [74.3, 438.0], [74.4, 444.0], [74.5, 444.0], [74.6, 444.0], [74.7, 444.0], [74.8, 444.0], [74.9, 450.0], [75.0, 450.0], [75.1, 450.0], [75.2, 450.0], [75.3, 451.0], [75.4, 451.0], [75.5, 451.0], [75.6, 451.0], [75.7, 465.0], [75.8, 465.0], [75.9, 465.0], [76.0, 465.0], [76.1, 466.0], [76.2, 466.0], [76.3, 466.0], [76.4, 466.0], [76.5, 471.0], [76.6, 471.0], [76.7, 471.0], [76.8, 471.0], [76.9, 475.0], [77.0, 475.0], [77.1, 475.0], [77.2, 475.0], [77.3, 477.0], [77.4, 477.0], [77.5, 477.0], [77.6, 477.0], [77.7, 479.0], [77.8, 479.0], [77.9, 479.0], [78.0, 479.0], [78.1, 490.0], [78.2, 490.0], [78.3, 490.0], [78.4, 490.0], [78.5, 493.0], [78.6, 493.0], [78.7, 493.0], [78.8, 493.0], [78.9, 500.0], [79.0, 500.0], [79.1, 500.0], [79.2, 500.0], [79.3, 509.0], [79.4, 509.0], [79.5, 509.0], [79.6, 509.0], [79.7, 517.0], [79.8, 517.0], [79.9, 517.0], [80.0, 517.0], [80.1, 540.0], [80.2, 540.0], [80.3, 540.0], [80.4, 540.0], [80.5, 545.0], [80.6, 545.0], [80.7, 545.0], [80.8, 545.0], [80.9, 546.0], [81.0, 546.0], [81.1, 546.0], [81.2, 546.0], [81.3, 552.0], [81.4, 552.0], [81.5, 552.0], [81.6, 552.0], [81.7, 555.0], [81.8, 555.0], [81.9, 555.0], [82.0, 555.0], [82.1, 556.0], [82.2, 556.0], [82.3, 556.0], [82.4, 556.0], [82.5, 562.0], [82.6, 562.0], [82.7, 562.0], [82.8, 562.0], [82.9, 571.0], [83.0, 571.0], [83.1, 571.0], [83.2, 571.0], [83.3, 575.0], [83.4, 575.0], [83.5, 575.0], [83.6, 575.0], [83.7, 592.0], [83.8, 592.0], [83.9, 592.0], [84.0, 592.0], [84.1, 595.0], [84.2, 595.0], [84.3, 595.0], [84.4, 595.0], [84.5, 596.0], [84.6, 596.0], [84.7, 596.0], [84.8, 596.0], [84.9, 601.0], [85.0, 601.0], [85.1, 601.0], [85.2, 601.0], [85.3, 605.0], [85.4, 605.0], [85.5, 605.0], [85.6, 605.0], [85.7, 606.0], [85.8, 606.0], [85.9, 606.0], [86.0, 606.0], [86.1, 610.0], [86.2, 610.0], [86.3, 610.0], [86.4, 610.0], [86.5, 611.0], [86.6, 611.0], [86.7, 611.0], [86.8, 611.0], [86.9, 617.0], [87.0, 617.0], [87.1, 617.0], [87.2, 617.0], [87.3, 624.0], [87.4, 624.0], [87.5, 624.0], [87.6, 624.0], [87.7, 627.0], [87.8, 627.0], [87.9, 627.0], [88.0, 627.0], [88.1, 631.0], [88.2, 631.0], [88.3, 631.0], [88.4, 631.0], [88.5, 632.0], [88.6, 632.0], [88.7, 632.0], [88.8, 632.0], [88.9, 645.0], [89.0, 645.0], [89.1, 645.0], [89.2, 645.0], [89.3, 648.0], [89.4, 648.0], [89.5, 648.0], [89.6, 648.0], [89.7, 651.0], [89.8, 651.0], [89.9, 651.0], [90.0, 651.0], [90.1, 660.0], [90.2, 660.0], [90.3, 660.0], [90.4, 660.0], [90.5, 670.0], [90.6, 670.0], [90.7, 670.0], [90.8, 670.0], [90.9, 670.0], [91.0, 670.0], [91.1, 670.0], [91.2, 670.0], [91.3, 702.0], [91.4, 702.0], [91.5, 702.0], [91.6, 702.0], [91.7, 703.0], [91.8, 703.0], [91.9, 703.0], [92.0, 703.0], [92.1, 704.0], [92.2, 704.0], [92.3, 704.0], [92.4, 704.0], [92.5, 783.0], [92.6, 783.0], [92.7, 783.0], [92.8, 783.0], [92.9, 859.0], [93.0, 859.0], [93.1, 859.0], [93.2, 859.0], [93.3, 866.0], [93.4, 866.0], [93.5, 866.0], [93.6, 866.0], [93.7, 877.0], [93.8, 877.0], [93.9, 877.0], [94.0, 877.0], [94.1, 884.0], [94.2, 884.0], [94.3, 884.0], [94.4, 884.0], [94.5, 908.0], [94.6, 908.0], [94.7, 908.0], [94.8, 908.0], [94.9, 911.0], [95.0, 911.0], [95.1, 911.0], [95.2, 911.0], [95.3, 932.0], [95.4, 932.0], [95.5, 932.0], [95.6, 932.0], [95.7, 943.0], [95.8, 943.0], [95.9, 943.0], [96.0, 943.0], [96.1, 949.0], [96.2, 949.0], [96.3, 949.0], [96.4, 949.0], [96.5, 999.0], [96.6, 999.0], [96.7, 999.0], [96.8, 999.0], [96.9, 1065.0], [97.0, 1065.0], [97.1, 1065.0], [97.2, 1065.0], [97.3, 1171.0], [97.4, 1171.0], [97.5, 1171.0], [97.6, 1171.0], [97.7, 1201.0], [97.8, 1201.0], [97.9, 1201.0], [98.0, 1201.0], [98.1, 1213.0], [98.2, 1213.0], [98.3, 1213.0], [98.4, 1213.0], [98.5, 1235.0], [98.6, 1235.0], [98.7, 1235.0], [98.8, 1235.0], [98.9, 1469.0], [99.0, 1469.0], [99.1, 1469.0], [99.2, 1469.0], [99.3, 1581.0], [99.4, 1581.0], [99.5, 1581.0], [99.6, 1581.0], [99.7, 5656.0], [99.8, 5656.0], [99.9, 5656.0], [100.0, 5656.0]], "isOverall": false, "label": "Головна auto.ria", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 81.0, "series": [{"data": [[0.0, 44.0], [600.0, 16.0], [700.0, 4.0], [200.0, 21.0], [800.0, 4.0], [900.0, 6.0], [1000.0, 1.0], [1100.0, 1.0], [300.0, 35.0], [1200.0, 3.0], [1400.0, 1.0], [5600.0, 1.0], [1500.0, 1.0], [100.0, 81.0], [400.0, 16.0], [500.0, 15.0]], "isOverall": false, "label": "Головна auto.ria", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 198.0, "series": [{"data": [[0.0, 198.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 50.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 35.10399999999997, "minX": 1.79664114E12, "maxY": 35.10399999999997, "series": [{"data": [[1.79664114E12, 35.10399999999997]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79664114E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 86.0, "minX": 1.0, "maxY": 2994.0, "series": [{"data": [[2.0, 819.5], [3.0, 465.0], [4.0, 466.0], [5.0, 505.0], [6.0, 648.0], [7.0, 210.0], [8.0, 121.0], [9.0, 479.0], [10.0, 86.0], [11.0, 2994.0], [12.0, 331.5], [13.0, 495.0], [14.0, 203.0], [15.0, 172.0], [16.0, 234.0], [17.0, 352.75], [18.0, 424.75], [19.0, 432.8], [20.0, 247.0], [21.0, 181.0], [22.0, 348.25], [23.0, 286.3333333333333], [24.0, 394.75], [25.0, 315.5], [26.0, 464.8333333333333], [27.0, 408.8], [28.0, 211.0], [29.0, 273.0], [30.0, 201.5], [31.0, 160.16666666666666], [32.0, 401.5], [33.0, 461.5], [34.0, 258.125], [35.0, 507.1666666666667], [36.0, 332.25], [37.0, 611.6249999999999], [38.0, 435.25], [39.0, 293.22222222222223], [40.0, 164.875], [41.0, 329.53333333333336], [42.0, 161.6], [43.0, 191.4], [44.0, 380.6], [45.0, 293.2], [46.0, 112.75], [47.0, 167.16666666666669], [48.0, 151.8], [49.0, 228.0], [50.0, 282.204081632653], [1.0, 353.5]], "isOverall": false, "label": "Головна auto.ria", "isController": false}, {"data": [[35.10399999999997, 336.36800000000005]], "isOverall": false, "label": "Головна auto.ria-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 791.6666666666666, "minX": 1.79664114E12, "maxY": 4201733.266666667, "series": [{"data": [[1.79664114E12, 4201733.266666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79664114E12, 791.6666666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79664114E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 336.36800000000005, "minX": 1.79664114E12, "maxY": 336.36800000000005, "series": [{"data": [[1.79664114E12, 336.36800000000005]], "isOverall": false, "label": "Головна auto.ria", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79664114E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 104.80799999999994, "minX": 1.79664114E12, "maxY": 104.80799999999994, "series": [{"data": [[1.79664114E12, 104.80799999999994]], "isOverall": false, "label": "Головна auto.ria", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79664114E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 15.471999999999994, "minX": 1.79664114E12, "maxY": 15.471999999999994, "series": [{"data": [[1.79664114E12, 15.471999999999994]], "isOverall": false, "label": "Головна auto.ria", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79664114E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 70.0, "minX": 1.79664114E12, "maxY": 5656.0, "series": [{"data": [[1.79664114E12, 5656.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79664114E12, 659.1]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79664114E12, 1523.880000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79664114E12, 920.4499999999998]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79664114E12, 70.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79664114E12, 200.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79664114E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 123.0, "minX": 1.0, "maxY": 470.5, "series": [{"data": [[33.0, 152.0], [1.0, 353.5], [18.0, 192.5], [37.0, 123.0], [22.0, 169.5], [12.0, 365.5], [3.0, 470.5], [28.0, 361.0], [29.0, 128.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 37.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 64.5, "minX": 1.0, "maxY": 127.5, "series": [{"data": [[33.0, 80.0], [1.0, 64.5], [18.0, 90.0], [37.0, 79.0], [22.0, 73.0], [12.0, 127.5], [3.0, 81.5], [28.0, 89.0], [29.0, 89.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 37.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 4.166666666666667, "minX": 1.79664114E12, "maxY": 4.166666666666667, "series": [{"data": [[1.79664114E12, 4.166666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79664114E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 4.166666666666667, "minX": 1.79664114E12, "maxY": 4.166666666666667, "series": [{"data": [[1.79664114E12, 4.166666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79664114E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 4.166666666666667, "minX": 1.79664114E12, "maxY": 4.166666666666667, "series": [{"data": [[1.79664114E12, 4.166666666666667]], "isOverall": false, "label": "Головна auto.ria-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79664114E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 4.166666666666667, "minX": 1.79664114E12, "maxY": 4.166666666666667, "series": [{"data": [[1.79664114E12, 4.166666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79664114E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

