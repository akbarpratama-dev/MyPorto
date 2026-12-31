'use client'
import {defineConfig, defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'
function copyFields(){
  return [
    defineField({name:'category',title:'Project type',type:'string'}),
    defineField({name:'result',title:'Short description',type:'text',rows:3}),
    defineField({name:'alt',title:'Cover alt text',type:'string'}),
    defineField({name:'presentedAt',type:'string'}),
    defineField({name:'role',type:'string'}),
    defineField({name:'problem',type:'text'}),
    ...['research','process','closing'].map(name=>defineField({
      name,type:'object',fields:[
        defineField({name:'title',type:'string',validation:r=>r.required()}),
        defineField({name:'text',type:'text',validation:r=>r.required()}),
      ],
    })),
    defineField({name:'about',title:'About / Solution',type:'text'}),
    defineField({name:'contribution',type:'text'}),
    defineField({name:'stepsHeading',type:'string'}),
  ]
}

const project = defineType({
  name:'portfolioProject', title:'Projects', type:'document',
  groups:[
    {name:'shared',title:'General & media'},
    {name:'en',title:'English'},
    {name:'id',title:'Bahasa Indonesia'},
    {name:'gallery',title:'Steps · EN & ID'},
  ],
  fields:[
    defineField({name:'name',type:'string',group:'shared',validation:r=>r.required()}),
    defineField({name:'slug',type:'slug',group:'shared',options:{source:'name'},validation:r=>r.required()}),
    defineField({name:'year',type:'string',group:'shared'}),
    defineField({name:'stack',type:'string',group:'shared'}),
    defineField({name:'repo',title:'GitHub repository name',type:'string',group:'shared'}),
    defineField({name:'live',type:'url',group:'shared'}),
    defineField({name:'order',type:'number',group:'shared',initialValue:10}),
    defineField({name:'fullFrame',title:'Show full frame without cropping',type:'boolean',group:'shared'}),
    ...['cover','mockup','sketch','video'].flatMap(name=>[
      defineField({name,type:name==='video'?'file':'image',group:'shared',options:name==='video'?{accept:'video/*'}:{}}),
      defineField({name:name+'Path',type:'string',group:'shared',readOnly:true,hidden:({value})=>!value,
        description:'Original website asset. Upload above to override it for both languages.'}),
    ]),
    ...copyFields().map(field=>({...field,group:'en',...(field.name==='result'?{validation:r=>r.required()}:{})})),
    defineField({name:'indonesian',title:'Bahasa Indonesia',group:'id',type:'object',
      description:'Kolom kosong mengikuti versi Inggris. Edit teks tiap gambar di Steps · EN & ID.',
      fields:copyFields()}),
    defineField({name:'steps',type:'array',group:'gallery',of:[{type:'object',fields:[
      defineField({name:'image',type:'image'}),
      defineField({name:'imagePath',type:'string',readOnly:true,hidden:({value})=>!value}),
      defineField({name:'title',title:'Title · EN',type:'string',validation:r=>r.required()}),
      defineField({name:'text',title:'Description · EN',type:'text'}),
      defineField({name:'alt',title:'Alt text · EN',type:'string'}),
      defineField({name:'indonesian',title:'Bahasa Indonesia',type:'object',fields:[
        defineField({name:'title',title:'Judul',type:'string'}),
        defineField({name:'text',title:'Deskripsi',type:'text'}),
        defineField({name:'alt',title:'Teks alternatif',type:'string'}),
      ]}),
    ]}]}),
  ],
})

const journey = defineType({
  name:'journeyEntry', title:'My Journey', type:'document',
  groups:[{name:'en',title:'English'},{name:'id',title:'Bahasa Indonesia'},{name:'media',title:'Media & order'}],
  fields:[
    defineField({name:'indonesian',title:'Bahasa Indonesia',type:'object',group:'id',fields:[
      defineField({name:'title',title:'Judul',type:'string'}),
      defineField({name:'year',title:'Tahun',type:'string'}),
      defineField({name:'caption',title:'Keterangan',type:'string'}),
      defineField({name:'detail',title:'Cerita',type:'text'}),
    ]}),
    defineField({name:'title',group:'en',type:'string',validation:r=>r.required()}),
    defineField({name:'year',group:'en',type:'string',validation:r=>r.required()}),
    defineField({name:'caption',group:'en',type:'string'}),
    defineField({name:'detail',group:'en',type:'text'}),
    defineField({name:'image',group:'media',type:'image'}),
    defineField({name:'imagePath',type:'string',hidden:true}),
    defineField({name:'localKey',type:'string',hidden:true}),
    defineField({name:'order',group:'media',type:'number',initialValue:10}),
  ],
})

export const config = defineConfig({
  name:'portfolio', title:'Akbar Portfolio', basePath:'/studio',
  projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins:[structureTool()],
  schema:{types:[project,journey]},
})

export default config
