import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { GridStack, GridStackOptions, GridStackWidget } from 'gridstack';

@Component({
  selector: 'app-gridstack',
  standalone: true,
  imports: [],
  templateUrl: './gridstack.component.html',
  styleUrl: './gridstack.component.scss'
})
// export class GridstackComponent {

// }

export class GridstackComponent implements AfterViewInit {
  // @ViewChild('grid', { static: true }) gridRef!: ElementRef;

  // grid!: GridStack;
  // gridItems = [
  //   { id: 1, x: 0, y: 0, width: 2, height: 2 },
  //   { id: 2, x: 2, y: 0, width: 2, height: 2 },
  //   { id: 3, x: 4, y: 0, width: 2, height: 2 }
  // ];

  // ngAfterViewInit(): void {
  //   const options: GridStackOptions = {
  //     cellHeight: 100,
  //     margin: 10 // Use margin instead of verticalMargin
  //   };
    
  //   this.grid = GridStack.init(options, this.gridRef.nativeElement);
  // }

  public items: GridStackWidget[] = [
    { x: 9, y: 0, w: 3, h: 3, content: '0' },

    { x: 0, y: 0, w: 9, h: 6, content: `
        <img src="https://www.mountainphotography.com/images/xl/20100923-Capitol-Sunset.jpg" 
             alt="Capitol Sunset" 
             style="width: 100%; height: 100%; object-fit: fill">
      ` },
    { x: 9, y: 0, w: 3, h: 3, content: '1' },
    { x: 9, y: 0, w: 3, h: 3, content: '3' },

    // { x: 9, y: 3, w: 3, h: 3, content: `
    //     <select style="width: 100%; height: 100%;">
    //       <option value="option1">Option 1</option>
    //       <option value="option2">Option 2</option>
    //       <option value="option3">Option 3</option>
    //     </select>
    //   ` },
  ];
  private grid!: any;

  constructor() {}
  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }

  // simple div above doesn't require Angular to run, so init gridstack here
  public ngOnInit() {
    this.grid = GridStack.init({
      cellHeight: 70,
    })
    // .load(this.items); // and load our content directly (will create DOM)

    setTimeout(() => {
      this.attachClickEvent();
    }, 100); // Timeout to ensure DOM is rendered
  }

    // Attach click event to each widget
    private attachClickEvent() {
      const items = document.querySelectorAll('.grid-stack-item-content');
      items.forEach(item => {
        item.addEventListener('click', (event) => {
          console.log('Clicked on:', (event.target as HTMLElement).textContent);
        });
      });
    }

    count = 1
  public add() {
    this.grid.addWidget({w: 3, content: this.count++});

    // this.grid.addWidget({w: 3, content: '<video src="https://clavisign.clavis.digital/backend/public/storage/assets/creative_doc/Alpha-Shot_OJyJ.mp4" autoplay controls style="height:100%; width="100%"></video>'});
    setTimeout(() => {
      this.attachClickEvent();
    }, 100); // Timeout to ensure DOM is rendered
  }
  // public delete() {
  //   console.log(this.grid.engine.nodes,"this.grid.engine.nodes");
    
  //   this.grid.removeWidget(this.grid.engine.nodes[5]?.el!);
  //   console.log(this.grid.engine.nodes,"this.grid.engine.nodes");

  // }

  public delete(id:any) {
    console.log(this.grid.engine.nodes,"this.grid.engine.nodes",id);
    
    this.grid.removeWidget(this.grid.engine.nodes[id-1]?.el!);
    console.log(this.grid.engine.nodes,"this.grid.engine.nodes",id);

  }
  public change() {
   this.grid.update(this.grid.engine.nodes[0]?.el!, {w: 1});
  }

  gridEl: any;

    // Export Grid Layout as HTML with CSS
//   public exportAsHTMLWithCSS() {
//     const widgets : any = this.grid.save();
//     let exportHTML = `
//     <html>
//     <head>
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/gridstack.js/4.3.1/gridstack.min.css">
//       <style>
//         body {
//           font-family: Arial, sans-serif;
//         }
//         // .grid-stack-item-content {
//         //   background-color: #ccc;
//         //   display: flex;
//         //   align-items: center;
//         //   justify-content: center;
//         //   font-size: 16px;
//         //   border: 1px solid #999;
//         // }

//         .grid-stack-item-content {
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     background-color: #f0f0f0;
//     border: 1px solid #ccc;
//   }
//   .grid-stack{position:relative}.grid-stack-rtl{direction:ltr}.grid-stack-rtl>.grid-stack-item{direction:rtl}.grid-stack-placeholder>.placeholder-content{background-color:rgba(0,0,0,.1);margin:0;position:absolute;width:auto;z-index:0!important}.grid-stack>.grid-stack-item{position:absolute;padding:0}.grid-stack>.grid-stack-item>.grid-stack-item-content{margin:0;position:absolute;width:auto;overflow-x:hidden;overflow-y:auto}.grid-stack>.grid-stack-item.size-to-content:not(.size-to-content-max)>.grid-stack-item-content{overflow-y:hidden}.grid-stack-item>.ui-resizable-handle{position:absolute;font-size:.1px;display:block;-ms-touch-action:none;touch-action:none}.grid-stack-item.ui-resizable-autohide>.ui-resizable-handle,.grid-stack-item.ui-resizable-disabled>.ui-resizable-handle{display:none}.grid-stack-item>.ui-resizable-ne,.grid-stack-item>.ui-resizable-nw,.grid-stack-item>.ui-resizable-se,.grid-stack-item>.ui-resizable-sw{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="%23666" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 20 20"><path d="m10 3 2 2H8l2-2v14l-2-2h4l-2 2"/></svg>');background-repeat:no-repeat;background-position:center}.grid-stack-item>.ui-resizable-ne{transform:translate(0,10px) rotate(45deg)}.grid-stack-item>.ui-resizable-sw{transform:rotate(45deg)}.grid-stack-item>.ui-resizable-nw{transform:translate(0,10px) rotate(-45deg)}.grid-stack-item>.ui-resizable-se{transform:rotate(-45deg)}.grid-stack-item>.ui-resizable-nw{cursor:nw-resize;width:20px;height:20px;top:0}.grid-stack-item>.ui-resizable-n{cursor:n-resize;height:10px;top:0;left:25px;right:25px}.grid-stack-item>.ui-resizable-ne{cursor:ne-resize;width:20px;height:20px;top:0}.grid-stack-item>.ui-resizable-e{cursor:e-resize;width:10px;top:15px;bottom:15px}.grid-stack-item>.ui-resizable-se{cursor:se-resize;width:20px;height:20px}.grid-stack-item>.ui-resizable-s{cursor:s-resize;height:10px;left:25px;bottom:0;right:25px}.grid-stack-item>.ui-resizable-sw{cursor:sw-resize;width:20px;height:20px}.grid-stack-item>.ui-resizable-w{cursor:w-resize;width:10px;top:15px;bottom:15px}.grid-stack-item.ui-draggable-dragging>.ui-resizable-handle{display:none!important}.grid-stack-item.ui-draggable-dragging{will-change:left,top;cursor:move}.grid-stack-item.ui-resizable-resizing{will-change:width,height}.ui-draggable-dragging,.ui-resizable-resizing{z-index:10000}.ui-draggable-dragging>.grid-stack-item-content,.ui-resizable-resizing>.grid-stack-item-content{box-shadow:1px 4px 6px rgba(0,0,0,.2);opacity:.8}.grid-stack-animate,.grid-stack-animate .grid-stack-item{transition:left .3s,top .3s,height .3s,width .3s}.grid-stack-animate .grid-stack-item.grid-stack-placeholder,.grid-stack-animate .grid-stack-item.ui-draggable-dragging,.grid-stack-animate .grid-stack-item.ui-resizable-resizing{transition:left 0s,top 0s,height 0s,width 0s}.grid-stack>.grid-stack-item[gs-y="0"]{top:0}.grid-stack>.grid-stack-item[gs-x="0"]{left:0}.gs-12>.grid-stack-item{width:8.333%}.gs-12>.grid-stack-item[gs-x="1"]{left:8.333%}.gs-12>.grid-stack-item[gs-w="2"]{width:16.667%}.gs-12>.grid-stack-item[gs-x="2"]{left:16.667%}.gs-12>.grid-stack-item[gs-w="3"]{width:25%}.gs-12>.grid-stack-item[gs-x="3"]{left:25%}.gs-12>.grid-stack-item[gs-w="4"]{width:33.333%}.gs-12>.grid-stack-item[gs-x="4"]{left:33.333%}.gs-12>.grid-stack-item[gs-w="5"]{width:41.667%}.gs-12>.grid-stack-item[gs-x="5"]{left:41.667%}.gs-12>.grid-stack-item[gs-w="6"]{width:50%}.gs-12>.grid-stack-item[gs-x="6"]{left:50%}.gs-12>.grid-stack-item[gs-w="7"]{width:58.333%}.gs-12>.grid-stack-item[gs-x="7"]{left:58.333%}.gs-12>.grid-stack-item[gs-w="8"]{width:66.667%}.gs-12>.grid-stack-item[gs-x="8"]{left:66.667%}.gs-12>.grid-stack-item[gs-w="9"]{width:75%}.gs-12>.grid-stack-item[gs-x="9"]{left:75%}.gs-12>.grid-stack-item[gs-w="10"]{width:83.333%}.gs-12>.grid-stack-item[gs-x="10"]{left:83.333%}.gs-12>.grid-stack-item[gs-w="11"]{width:91.667%}.gs-12>.grid-stack-item[gs-x="11"]{left:91.667%}.gs-12>.grid-stack-item[gs-w="12"]{width:100%}.gs-1>.grid-stack-item{width:100%}

//       </style>
//     </head>
//     <body>
//       <div class="grid-stack gs-12 gs-id-0 grid-stack-animate">\n`;

//     widgets.forEach((widget : any) => {
//       exportHTML += `
//         <div class="grid-stack-item"
//              gs-x="${widget.x}"
//              gs-y="${widget.y}"
//              gs-w="${widget.w}"
//              gs-h="${widget.h}">
//           <div class="grid-stack-item-content">${widget.content}</div>
//         </div>\n`;
//     });

//     exportHTML += `
//       </div>
//       <script src="https://cdnjs.cloudflare.com/ajax/libs/gridstack.js/4.3.1/gridstack.all.min.js"></script>
//       <script>
//         document.addEventListener('DOMContentLoaded', function () {
//           GridStack.init();
//         });
//       </script>
//     </body>
//     </html>`;

// console.log(exportHTML,"exportHTML");

//     // Now, download this as an HTML file
//     this.downloadFile(exportHTML, 'grid-layout-with-css.html', 'text/html');
//   }


// public exportAsHTMLWithCSS() {
//   const widgets: any = this.grid.save();
  
//   // Define basic HTML and include only essential GridStack CSS
//   let exportHTML = `
//     <html>
//     <head>
//       <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/gridstack.js/9.5.1/gridstack.min.css">
//       <style>
//         body {
//           font-family: Arial, sans-serif;
//         }
//         .grid-stack-item-content {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background-color: #f0f0f0;
//           border: 1px solid #ccc;
//           padding: 10px;
//         }
//         .grid-stack {
//           position: relative;
//           width: 100%;
//         }
//         .grid-stack-item {
//           position: absolute;
//         }
//         .grid-stack-item-content {
//           width: 100%;
//           height: 100%;
//         }
//       </style>
//     </head>
//     <body>
//       <div class="grid-stack">\n`;

//   // Loop through each widget and append its properties
//   widgets.forEach((widget: any) => {
//     exportHTML += `
//         <div class="grid-stack-item"
//              gs-x="${widget.x}"
//              gs-y="${widget.y}"
//              gs-w="${widget.w}"
//              gs-h="${widget.h}">
//           <div class="grid-stack-item-content">${widget.content}</div>
//         </div>\n`;
//   });

//   exportHTML += `
//       </div>
//       <script src="https://cdnjs.cloudflare.com/ajax/libs/gridstack.js/9.5.1/gridstack.min.js"></script>
//       <script>
//         document.addEventListener('DOMContentLoaded', function () {
//           var grid = GridStack.init();
//         });
//       </script>
//     </body>
//     </html>`;

//   // Log to see the export
//   console.log(exportHTML, "exportHTML");

//   // Now, download this as an HTML file
//   this.downloadFile(exportHTML, 'grid-layout-with-css.html', 'text/html');
// }





public exportAsHTMLWithCSS() {
  const cellHeight = 70; // Match the cellHeight used in your grid initialization
  const margin = 10; // Match the margin used in your grid initialization

  // Get all the current widgets in the grid with exact positions and sizes
  const widgets = this.grid.engine.nodes;

  // Create the HTML structure
  let exportHTML = `
  <html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
      }
      .grid-stack {
        position: relative;
        width: ${this.grid.containerEl?.offsetWidth || 'auto'};
        height: ${this.grid.containerEl?.offsetHeight || 'auto'};
      }
      .grid-stack-item {
        position: fixed;
        box-sizing: border-box;
        margin: 0;
      }
      .grid-stack-item-content {
        background-color: #ccc;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        border: 1px solid #999;
        height : 100%
      }
    </style>
  </head>
  <body>
    <div class="grid-stack">\n`;

  widgets.forEach((widget:any) => {
    // const x = widget.x * (cellHeight + margin);
    // const y = widget.y * (cellHeight + margin);
    // const w = widget.w * (cellHeight + margin);
    // const h = widget.h * (cellHeight + margin);
    const x = widget.x * (100/12);
    const y = widget.y * (100/12);
    const w = widget.w * (100/12);
    const h = widget.h * (100/12);
    console.log(widget,"widget");
    

    console.log(`left: ${x}%; top: ${y}%; width: ${w}px; height: ${h}%`,"left-right-width-height");
    
    exportHTML += `
      <div class="grid-stack-item"
           style="left: ${x}%; top: ${y}%; width: ${w}%; height: ${h}vh;"
           gs-x="${widget.x}"
           gs-y="${widget.y}"
           gs-w="${widget.w}"
           gs-h="${widget.h}">
        <div class="grid-stack-item-content">${widget.el?.querySelector('.grid-stack-item-content')?.innerHTML || ''}</div>
      </div>\n`;
  });

  exportHTML += `
    </div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gridstack.js/4.4/gridstack.all.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', function () {
        GridStack.init({
          cellHeight: ${cellHeight},
          margin: ${margin}
        });
      });
    </script>
  </body>
  </html>`;

  // Now, download this as an HTML file
  this.downloadFile(exportHTML, 'grid-layout-with-css.html', 'text/html');
}


  // Helper function to download file
  private downloadFile(content: string, fileName: string, contentType: string) {
    const blob = new Blob([content], { type: contentType });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    a.click();
  }
}
