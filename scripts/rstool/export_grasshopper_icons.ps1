<#
.SYNOPSIS
Exports icons drawn by Grasshopper components from a locally built RSTool assembly.
Companion to sync_command_icons.py --rendered-grasshopper. Run with PowerShell
using the same .NET major version as the local RSTool and Rhino assemblies.
No component constructor or Rhino session is started.
#>
param(
    [Parameter(Mandatory)] [string] $AssemblyPath,
    [Parameter(Mandatory)] [string] $RhinoRoot,
    [Parameter(Mandatory)] [string] $OutputDirectory
)

$ErrorActionPreference = 'Stop'
$componentIcons = [ordered]@{
    'XiRui.Animation.Alembic.MeshAbcTimelineComponent' = 'AbcTimeline_24.png'
    'XiRui.Animation.Alembic.ExportMeshAlembicComponent' = 'ExportMeshAlembic_24.png'
    'XiRui.Loop.RSToolLoopStartComponent' = 'LoopStart_24.png'
    'XiRui.Loop.RSToolLoopEndComponent' = 'LoopEnd_24.png'
    'XiRui.Loop.RSToolLoopHistoryComponent' = 'LoopHistory_24.png'
    'XiRui.Crv.LoopOffsetCrvOnSrf' = 'LoopOffsetCrvOnSrf_24.png'
    'XiRui.Math.ValueQuantization' = 'ValueQuantization_24.png'
    'XiRui.MeshSolutions.BakeVertexColorTexture' = 'BakeVertexColorTexture_24.png'
    'XiRui.MeshSolutions.TweenMesh' = 'TweenMesh_24.png'
    'XiRui.Points.SequentialClosestProjection' = 'SequentialClosestProjection_24.png'
    'XiRui.CreaseVertex' = 'CreaseVertex_24.png'
    'XiRui.SubDTool.TweenSubD' = 'TweenSubD_24.png'
    'XiRui.Surface.TweenSrf' = 'TweenSrf_24.png'
}

$null = [System.Reflection.Assembly]::LoadFrom((Join-Path $RhinoRoot 'System/RhinoCommon.dll'))
$null = [System.Reflection.Assembly]::LoadFrom((Join-Path $RhinoRoot 'Plug-ins/Grasshopper/GH_IO.dll'))
$null = [System.Reflection.Assembly]::LoadFrom((Join-Path $RhinoRoot 'Plug-ins/Grasshopper/Grasshopper.dll'))
$assembly = [System.Reflection.Assembly]::LoadFrom((Resolve-Path -LiteralPath $AssemblyPath).Path)
$null = New-Item -ItemType Directory -Path $OutputDirectory -Force
$flags = [System.Reflection.BindingFlags]'Instance,NonPublic,DeclaredOnly'

foreach ($typeName in $componentIcons.Keys) {
    $type = $assembly.GetType($typeName, $true)
    $property = $type.GetProperty('Icon', $flags)
    if ($null -eq $property) {
        throw "Missing Icon override on $typeName"
    }
    $instance = [System.Runtime.CompilerServices.RuntimeHelpers]::GetUninitializedObject($type)
    $icon = $property.GetValue($instance)
    if ($null -eq $icon) {
        throw "The Icon override on $typeName returned null"
    }
    $destination = Join-Path $OutputDirectory $componentIcons[$typeName]
    $icon.Save($destination, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output "$typeName -> $($componentIcons[$typeName])"
}
