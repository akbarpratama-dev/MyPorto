'use client'
import {defineConfig, defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'
import {projects, reportSteps} from './app/projectData'
import {memories} from './app/journeyData'

const project = defineType({
  name:'portfolioProject', title:'Projects', type:'document',
  fields:[
    defineField({name:'name',type:'string',validation:r=>r.required()}),
    defineField({name:'slug',type:'slug',options:{source:'name'},validation:r=>r.required()}),
    defineField({name:'category',type:'string'}),
    defineField({name:'result',type:'text',validation:r=>r.required()}),
    defineField({name:'about',type:'text'}),
    defineField({name:'contribution',type:'text'}),
    defineField({name:'stepsHeading',type:'string'}),
    defineField({name:'year',type:'string'}),
    defineField({name:'presentedAt',type:'string'}),
    defineField({name:'stack',type:'string'}),
    defineField({name:'repo',title:'GitHub repository name',type:'string'}),
    defineField({name:'live',type:'url'}),
    defineField({name:'cover',type:'image'}),
    defineField({name:'alt',title:'Cover alt text',type:'string'}),
    defineField({name:'video',type:'file',options:{accept:'video/*'}}),
    defineField({name:'coverPath',type:'string',hidden:true}),
    defineField({name:'videoPath',type:'string',hidden:true}),
    defineField({name:'order',type:'number',initialValue:10}),
    defineField({name:'steps',type:'array',of:[{type:'object',fields:[
      defineField({name:'title',type:'string',validation:r=>r.required()}),
      defineField({name:'text',type:'text'}),
      defineField({name:'image',type:'image'}),
      defineField({name:'imagePath',type:'string',hidden:true}),
      defineField({name:'alt',type:'string'}),
    ]}]}),
  ],
})

const journey = defineType({
  name:'journeyEntry', title:'My Journey', type:'document',
  fields:[
    defineField({name:'title',type:'string',validation:r=>r.required()}),
    defineField({name:'year',type:'string',validation:r=>r.required()}),
    defineField({name:'caption',type:'string'}),
    defineField({name:'detail',type:'text'}),
    defineField({name:'image',type:'image'}),
    defineField({name:'imagePath',type:'string',hidden:true}),
    defineField({name:'localKey',type:'string',hidden:true}),
    defineField({name:'order',type:'number',initialValue:10}),
  ],
})

const laporwarga = projects.find(item=>item.slug==='laporwarga')!

export const config = defineConfig({
  name:'portfolio', title:'Akbar Portfolio', basePath:'/studio',
  projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset:process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins:[structureTool()],
  schema:{
    types:[project,journey],
    templates:previous=>[
      ...previous,
      ...projects.flatMap(({slug, cover, video, steps, ...fields},order)=>{
        if(slug !== 'lektura' && slug !== 'timerly') return []
        return [{
          id:slug+'-import', title:fields.name+' portfolio', schemaType:'portfolioProject',
          value:{
            ...fields, slug:{current:slug}, order, coverPath:cover, videoPath:video,
            steps:steps?.map(({image,...step},index)=>({...step,imagePath:image,_key:'step-'+index})),
          },
        }]
      }),
      {id:'laporwarga-example', title:'LaporWarga example', schemaType:'portfolioProject', value:{
        name:laporwarga.name, slug:{current:'laporwarga'}, category:laporwarga.category,
        result:laporwarga.result, stack:laporwarga.stack, repo:laporwarga.repo, alt:laporwarga.alt,
        year:'2026', presentedAt:'UII Informatics Expo', coverPath:'/laporwarga.webp',
        videoPath:laporwarga.video, order:0,
        steps:reportSteps.map(({image,...step},index)=>({...step, imagePath:image, _key:'step-'+index})),
      }},
      {id:'expo-example', title:'Informatics Expo example', schemaType:'journeyEntry', value:{
        ...memories[4], imagePath:'/journey/expo.png', localKey:'4', order:4,
      }},
    ],
  },
})
